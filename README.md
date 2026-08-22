# AI-Based Health and Fitness Tracking System

One-stop demo project that tracks daily fitness metrics and provides AI-powered diet and workout recommendations. This repository contains a lightweight Flask backend, a small AI service wrapper, and a vanilla-JS frontend for a simple, local demo.

## Features
- Log daily metrics (steps, sleep, water, workouts)
- Generate personalized diet and workout suggestions
- Simple conversational AI endpoint for health questions
- SQLite persistence for zero-configuration demos

## Repository Structure
- `backend/` — Flask app and AI service wrappers
  - `app.py` — Flask server and API routes
  - `ai_service.py` — AI recommendation logic / adapter
  - `models.py` — SQLAlchemy models and DB helpers
- `frontend/` — static client (HTML/CSS/JS)
- `instance/` — runtime folder (SQLite DB, local files)
- `requirements.txt` — Python dependencies
- `run.bat` — Convenience script to set up and run locally

## Requirements
- Python 3.8+ (3.10 recommended)
- Git (for cloning & pushing)

Install Python dependencies:

```powershell
python -m pip install -r requirements.txt
```

## Quickstart (local)
1. Clone the repository and open the project folder.
2. (Optional) Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

3. Install dependencies:

```powershell
python -m pip install -r requirements.txt
```

4. Start the app (Windows):

```powershell
.\run.bat
```

5. Open a browser at http://127.0.0.1:5000 (default Flask port) and use the frontend.

## Development & Running Backend Manually
Run the Flask app directly for development:

```powershell
cd backend
python app.py
```

By default the server listens on `127.0.0.1:5000`. See `backend/app.py` for configurable options.

## API Endpoints (overview)
- `GET /` — Frontend static index (served by Flask in demo mode)
- `POST /api/register` — Register a new user (example payload: username/email/password)
- `POST /api/login` — Login (returns JWT or session token depending on implementation)
- `POST /api/metrics` — Submit daily metrics (requires auth)
- `GET /api/metrics/<user_id>` — Retrieve metrics for a user
- `POST /api/ai/plan` — Request an AI-generated diet/workout plan
- `POST /api/ai/chat` — Ask a health question to the AI assistant

Refer to `backend/app.py` and `backend/ai_service.py` for exact payload shapes and parameters.

## Database
This project uses SQLite (file stored under `instance/` by default). SQLAlchemy models are in `backend/models.py`.

To recreate the database (development):

```powershell
python -c "from backend import models; models.init_db()"
```

## Tests
This repo does not include automated tests yet. You can manually exercise endpoints with `curl` or Postman.

## Contributing
- Create an issue for any bug or feature request.
- Open a pull request against `main` with a clear description and small, focused changes.

## License
Specify a license or add `LICENSE` file if you want to open-source this project. Currently no license is included — treat as private by default.

## Contact
Project maintained by the original author. For questions, open an issue in the upstream repository.

---

File updated and authored for a clearer developer onboarding experience.
