# Smart Water Quality Advisory Assistant

Standalone Node.js project for the Johnstone River water-quality dataset. No packages need to be installed.

## Run in VS Code

1. Open the `Smart-Water-Quality-Assistant` folder in VS Code.
2. Open its integrated terminal.
3. Run `node server.js` (Node.js 18 or newer).
4. Open `http://localhost:4000` in your browser.

For auto-restart while editing, use `node --watch server.js`.

## Optional LLM integration

Copy `.env.example` to `.env`, set `OPENAI_API_KEY`, then set that environment variable in your terminal before starting the server. Without it, the application uses its included deterministic safety-rule advisory.

## Included pipeline

- Ingests 25,354 hourly records.
- Flags IQR-based sensor anomalies and interpolates gaps no longer than six hours.
- Forecasts the next 24 hours of turbidity with a regression model using hourly/daily cyclical features and trend.
- Uses chronological 80/20 holdout validation.
- Presents explicit screening guidance; it does not declare water potable or replace local regulatory advice.
