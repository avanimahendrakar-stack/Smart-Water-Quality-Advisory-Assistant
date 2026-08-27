# Vana Jyoti

Virtual Herbal Garden for AYUSH medicinal plant exploration.

## Smart Water Quality Advisory Assistant

The additive `/water` module analyzes the supplied Johnstone River telemetry, cleans short sensor gaps, flags IQR anomalies, forecasts turbidity for the next 24 hours, and produces a cautious advisory. It works with deterministic safety rules by default; add `OPENAI_API_KEY` to `backend/.env` to enable the OpenAI Responses API wording layer. Start both applications, then open `http://localhost:3000/water`.

## Stack

- Frontend: Next.js 15 + React + Tailwind CSS
- 3D UI: React Three Fiber + Drei
- State: Zustand
- Backend: Node.js + Express
- Database: MongoDB Atlas ready
- Storage target: AWS S3

## Structure

- `frontend/`: multipage web app
- `backend/`: REST API, models, routes

## Run

1. Install Node.js 20+
2. Run `npm install`
3. Run frontend: `npm run dev:frontend`
4. Run backend: `npm run dev:backend`

## Environment

Frontend:

- `NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api`

Backend:

- `PORT=4000`
- `MONGODB_URI=your_mongodb_connection`
- `CLIENT_URL=http://localhost:3000`
- `AWS_REGION=ap-south-1`
- `AWS_S3_BUCKET=your_bucket_name`
- `AWS_ACCESS_KEY_ID=your_key`
- `AWS_SECRET_ACCESS_KEY=your_secret`
