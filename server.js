import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getAdvisory, getWaterOverview } from "./services/waterQualityService.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].trim();
  }
}
const port = Number(process.env.PORT || 4000);

function send(res, status, body, type = "application/json") {
  res.writeHead(status, { "Content-Type": `${type}; charset=utf-8` });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/overview") return send(res, 200, { success: true, data: getWaterOverview() });
  if (req.method === "POST" && req.url === "/api/advisory") {
    let raw = "";
    req.on("data", (chunk) => { raw += chunk; });
    req.on("end", async () => {
      try { return send(res, 200, { success: true, data: await getAdvisory(JSON.parse(raw || "{}").question || "") }); }
      catch { return send(res, 400, { success: false, message: "Invalid advisory request." }); }
    });
    return;
  }
  if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) return send(res, 200, fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf8"), "text/html");
  return send(res, 404, { success: false, message: "Not found" });
});

server.listen(port, () => console.log(`Smart Water Quality Assistant is running at http://localhost:${port}`));
