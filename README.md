# Simple Calculator

A small calculator app with a React/Vite frontend and a FastAPI backend.

## Prerequisites

Install these before running or pushing the project:

- Git
- GitHub account
- Node.js and npm
- Python 3.9 or newer
- `uv` for Python dependency management

Optional but recommended:

- GitHub CLI: `gh`
- SSH key connected to GitHub, or a GitHub personal access token for HTTPS pushes

## Run Locally

Start the backend:

```bash
uv sync
uv run fastapi dev backend/main.py
```

Start the frontend in another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend usually runs at:

```txt
http://localhost:5173
```

The backend usually runs at:

```txt
http://127.0.0.1:8000
```

## Before Pushing to GitHub

Important: on this machine, `git rev-parse --show-toplevel` currently reports:

```txt
/Users/sashamakam
```

That means Git may be tracking your whole home directory, not only this project. Before pushing, make sure the repository root is the project folder you actually want to publish.

From this project folder:

```bash
pwd
```

You should be in:

```txt
/Users/sashamakam/simpcalc
```

Check Git status:

```bash
git status
```

If Git shows many unrelated files from your home directory, do not push yet. Create a clean repo just for this project.

## Push to GitHub

If this folder is not already its own Git repo, initialize it from inside `/Users/sashamakam/simpcalc`:

```bash
git init
```

Make sure large/generated folders are ignored, especially:

```txt
.venv/
frontend/node_modules/
frontend/dist/
__pycache__/
```

Then commit:

```bash
git add .
git commit -m "Initial commit"
```

Create a new empty repository on GitHub, then connect it:

```bash
git remote add origin https://github.com/YOUR_USERNAME/simpcalc.git
git branch -M main
git push -u origin main
```

If you use SSH instead of HTTPS:

```bash
git remote add origin git@github.com:YOUR_USERNAME/simpcalc.git
git branch -M main
git push -u origin main
```

## Useful Checks

Frontend lint:

```bash
cd frontend
npm run lint
```

Frontend build:

```bash
cd frontend
npm run build
```
