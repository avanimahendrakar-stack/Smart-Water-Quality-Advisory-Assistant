import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "../data/water/johnstone-river.csv");
const TARGET = "Turbidity";
const HORIZON_HOURS = 24;
const SCREENING_LIMITS = { turbidity: 5, nitrate: 10 };

let cached;

function percentile(values, p) {
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * p;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower);
}

function parseDataset() {
  const [header, ...lines] = fs.readFileSync(DATA_FILE, "utf8").trim().split(/\r?\n/);
  const fields = header.split(",");
  const raw = lines.map((line) => {
    const values = line.split(",");
    return Object.fromEntries(fields.map((field, index) => [field, values[index] === "" ? null : Number(values[index]) || values[index]]));
  });

  const numeric = ["Conductivity", "NO3", "Temp", "Turbidity"];
  const bounds = Object.fromEntries(numeric.map((field) => {
    const values = raw.map((row) => Number(row[field])).filter(Number.isFinite);
    const q1 = percentile(values, 0.25);
    const q3 = percentile(values, 0.75);
    const iqr = q3 - q1;
    return [field, { lower: Math.max(0, q1 - 3 * iqr), upper: q3 + 3 * iqr }];
  }));

  let anomalies = 0;
  const rows = raw.map((row) => {
    const cleaned = { timestamp: row.Timestamp };
    for (const field of numeric) {
      const value = row[field] === null ? Number.NaN : Number(row[field]);
      if (!Number.isFinite(value)) cleaned[field] = null;
      else if (value < bounds[field].lower || value > bounds[field].upper) {
        cleaned[field] = null;
        anomalies += 1;
      } else cleaned[field] = value;
    }
    return cleaned;
  });

  for (const field of numeric) {
    for (let i = 0; i < rows.length; i += 1) {
      if (rows[i][field] !== null) continue;
      let end = i;
      while (end < rows.length && rows[end][field] === null) end += 1;
      const gap = end - i;
      if (gap <= 6 && i > 0 && end < rows.length && rows[i - 1][field] !== null) {
        const startValue = rows[i - 1][field];
        const endValue = rows[end][field];
        for (let offset = 0; offset < gap; offset += 1) rows[i + offset][field] = startValue + ((endValue - startValue) * (offset + 1)) / (gap + 1);
      }
      i = end;
    }
  }
  return { rows, anomalies, bounds };
}

function features(date, index, origin) {
  const hour = date.getUTCHours();
  const day = date.getUTCDay();
  return [1, Math.sin((2 * Math.PI * hour) / 24), Math.cos((2 * Math.PI * hour) / 24), Math.sin((2 * Math.PI * day) / 7), Math.cos((2 * Math.PI * day) / 7), (index - origin) / 1000];
}

function solve(matrix, vector) {
  const n = vector.length;
  const augmented = matrix.map((row, i) => [...row, vector[i]]);
  for (let col = 0; col < n; col += 1) {
    let pivot = col;
    for (let row = col + 1; row < n; row += 1) if (Math.abs(augmented[row][col]) > Math.abs(augmented[pivot][col])) pivot = row;
    [augmented[col], augmented[pivot]] = [augmented[pivot], augmented[col]];
    const divisor = augmented[col][col] || 1e-8;
    for (let j = col; j <= n; j += 1) augmented[col][j] /= divisor;
    for (let row = 0; row < n; row += 1) if (row !== col) {
      const factor = augmented[row][col];
      for (let j = col; j <= n; j += 1) augmented[row][j] -= factor * augmented[col][j];
    }
  }
  return augmented.map((row) => row[n]);
}

function fitRegression(rows) {
  const samples = rows.map((row, index) => ({ row, index })).filter(({ row }) => Number.isFinite(row[TARGET]));
  const origin = samples[0].index;
  const size = 6;
  const xtx = Array.from({ length: size }, () => Array(size).fill(0));
  const xty = Array(size).fill(0);
  for (const { row, index } of samples) {
    const x = features(new Date(row.timestamp), index, origin);
    for (let i = 0; i < size; i += 1) for (let j = 0; j < size; j += 1) xtx[i][j] += x[i] * x[j];
    for (let i = 0; i < size; i += 1) xty[i] += x[i] * row[TARGET];
  }
  return { coefficients: solve(xtx, xty), origin, samples };
}

function predict(model, timestamp, index) {
  const x = features(new Date(timestamp), index, model.origin);
  return Math.max(0, x.reduce((sum, value, i) => sum + value * model.coefficients[i], 0));
}

function evaluate(rows) {
  const usable = rows.map((row, index) => ({ row, index })).filter(({ row }) => Number.isFinite(row[TARGET]));
  const split = Math.floor(usable.length * 0.8);
  const cutoffIndex = usable[split].index;
  const model = fitRegression(rows.slice(0, cutoffIndex));
  const errors = usable.slice(split).map(({ row, index }) => row[TARGET] - predict(model, row.timestamp, index));
  return {
    method: "Chronological 80/20 holdout (train precedes test)",
    observations: usable.length,
    mae: Number((errors.reduce((sum, error) => sum + Math.abs(error), 0) / errors.length).toFixed(2)),
    rmse: Number(Math.sqrt(errors.reduce((sum, error) => sum + error ** 2, 0) / errors.length).toFixed(2))
  };
}

function statusFor(turbidity, nitrate) {
  if (turbidity > 25 || nitrate > SCREENING_LIMITS.nitrate) return "High caution";
  if (turbidity > SCREENING_LIMITS.turbidity) return "Caution";
  return "Monitor";
}

export function getWaterOverview() {
  if (cached) return cached;
  const { rows, anomalies, bounds } = parseDataset();
  const model = fitRegression(rows);
  const last = rows.at(-1);
  const lastDate = new Date(last.timestamp);
  const forecasts = Array.from({ length: HORIZON_HOURS }, (_, offset) => {
    const timestamp = new Date(lastDate.getTime() + (offset + 1) * 3600_000).toISOString();
    return { timestamp, turbidity: Number(predict(model, timestamp, rows.length + offset).toFixed(2)) };
  });
  const observed = rows.slice(-168).map((row) => ({ timestamp: row.timestamp, turbidity: row.Turbidity, nitrate: row.NO3, temperature: row.Temp }));
  const current = rows.slice().reverse().find((row) => Number.isFinite(row.Turbidity)) || last;
  cached = {
    source: "Johnstone River Real-Time Water Quality Dataset",
    target: TARGET,
    current: { timestamp: current.timestamp, turbidity: current.Turbidity, nitrate: current.NO3, temperature: current.Temp },
    forecasts,
    observed,
    status: statusFor(forecasts[0].turbidity, current.NO3),
    validation: evaluate(rows),
    quality: { totalRows: rows.length, flaggedAnomalies: anomalies, method: "IQR outlier flagging; interpolation only for gaps of 6 hours or less", bounds },
    limits: SCREENING_LIMITS
  };
  return cached;
}

export function localAdvisory(overview, question = "") {
  const peak = Math.max(...overview.forecasts.map((item) => item.turbidity));
  const now = overview.current.turbidity;
  const rise = peak - now;
  const nitrate = overview.current.nitrate;
  const nitrateText = Number.isFinite(nitrate) ? `Latest nitrate is ${nitrate.toFixed(2)} mg/L.` : "A recent nitrate reading is unavailable.";
  const action = peak > 25 ? "Avoid untreated contact and postpone recreation until readings are checked." : peak > 5 ? "Use caution: avoid untreated drinking and review conditions before recreation." : "Conditions are comparatively low-risk for turbidity, but this is not a drinking-water clearance.";
  return `${action} Forecast turbidity peaks near ${peak.toFixed(1)} NTU over the next 24 hours (${rise >= 0 ? "a rise" : "a drop"} of ${Math.abs(rise).toFixed(1)} NTU from the latest usable reading). ${nitrateText} ${question ? `Question noted: ${question}` : ""} Confirm decisions with local authorities and site-specific guidance.`;
}

export async function getAdvisory(question) {
  const overview = getWaterOverview();
  if (!process.env.OPENAI_API_KEY) return { text: localAdvisory(overview, question), provider: "Local safety rules" };
  try {
    const prompt = `You are a cautious water-quality advisory assistant. Do not claim water is potable and state this is a screening advisory, not a regulatory determination. Use only these facts: ${JSON.stringify({ current: overview.current, forecastPeakNTU: Math.max(...overview.forecasts.map((item) => item.turbidity)), screeningLimits: overview.limits, status: overview.status })}. User question: ${question || "Give a concise current advisory."}`;
    const response = await fetch("https://api.openai.com/v1/responses", { method: "POST", headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-5-mini", input: prompt, max_output_tokens: 220 }) });
    if (!response.ok) throw new Error("API request failed");
    const body = await response.json();
    return { text: body.output_text || localAdvisory(overview, question), provider: "OpenAI Responses API" };
  } catch {
    return { text: localAdvisory(overview, question), provider: "Local safety rules (LLM unavailable)" };
  }
}
