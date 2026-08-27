# Decision Log

## Data cleaning, features, and model

- Telemetry is processed in timestamp order to preserve the time-series sequence.
- Extreme readings are flagged with a conservative 3× IQR rule and treated as missing, avoiding unreliable sensor values.
- Only gaps of six hours or fewer are linearly interpolated; longer gaps stay missing to avoid creating artificial readings.
- Turbidity is the main forecast target because it has much better data coverage than NO3.
- Features include cyclic hour-of-day and day-of-week values, plus a scaled time trend. These capture repeating daily/weekly patterns.
- Ordinary least-squares regression was selected because it is explainable, lightweight, and dependency-free.
- A chronological 80/20 holdout validates the model: training data always comes before test data.

## LLM advisory layer

- The prompt receives only structured facts: latest values, forecast peak, screening limits, and status.
- It explicitly prohibits claims that water is potable and labels advice as a screening result, not a regulatory decision.
- The prompt does not ask the LLM for external facts, reducing hallucination risk.
- If no API key is available or the LLM fails, deterministic local safety rules create the advisory instead.
- Local authorities and site-specific guidance remain the final source for safety decisions.
