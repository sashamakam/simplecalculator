# Simple Calculator

A small calculator with a React/Vite frontend and a FastAPI backend for addition, subtraction, multiplication, and division.

## Run locally

With [uv](https://docs.astral.sh/uv/) installed, start the API from the repository root:

```sh
uv sync
uv run uvicorn backend.main:app --port 8000
```

In a second terminal, use Node.js 22.12+ and run:

```sh
cd frontend
npm ci
npm run dev -- --host localhost --port 5173 --strictPort
```

Open <http://localhost:5173> for the calculator or <http://localhost:8000/docs> for the API. The `POST /add`, `/sub`, `/mul`, and `/div` endpoints take two numbers as `num1` and `num2`. Division by zero returns HTTP 400.

From `frontend/`, run `npm run lint` to lint or `npm run build` to build.
