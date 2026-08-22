 # AI-Based Health and Fitness Tracking System

 [![Python](https://img.shields.io/badge/python-3.8%2B-blue)](https://www.python.org/) [![Status](https://img.shields.io/badge/status-active-success)]() [![License](https://img.shields.io/badge/license-none-lightgrey)]()

 A lightweight, local-first platform to log fitness metrics, track progress, and generate AI-assisted diet and workout recommendations via a simple REST backend and a vanilla-JS frontend.

 [Features](#features) • [Tech Stack](#tech-stack) • [Installation](#installation) • [Usage](#usage) • [Project Structure](#project-structure)
---

## Overview

This repository provides a small demo app to log daily metrics (steps, water, sleep, workouts), persist them with SQLite, and request AI-generated diet/workout briefs. It is intended for local development, experimentation, and as a starting point for extending into a full product.

### Goals

- Simple, reproducible local setup
- Clear separation between backend API and frontend UI
- Demonstrate AI-assisted recommendations with easily-replaceable adapters
---

## Features

- Log daily metrics: steps, calories, water intake, sleep, workouts
- Persist metrics locally via SQLite
- Retrieve historical metrics and simple trend summaries
- Request AI-generated diet/workout suggestions based on user profile
- Lightweight frontend to view, submit, and visualize metrics
- Simple conversational endpoint for health-related queries
---

## Tech Stack

- **Backend:** Python 3.8+, Flask
- **AI adapter:** `backend/ai_service.py` (pluggable, can call 3rd-party APIs or local heuristics)
- **Database:** SQLite via SQLAlchemy (`backend/models.py`)
- **Frontend:** Vanilla HTML/CSS/JavaScript in `frontend/`

---

## Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Setup Instructions (local)

1. Clone the repository and enter the project folder:

```powershell
git clone https://github.com/Bhagavathimurugesan816/AI-Based-Health-and-Fitness-Tracking-System.git
cd AI_Health_Fitness_Tracker
```
2. (Optional) Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```
3. Install Python dependencies:

```powershell
python -m pip install -r requirements.txt
```
---

## Usage

1. Start the backend server (from the project root):

```powershell
cd backend
python app.py
```

By default the Flask app listens on `http://127.0.0.1:5000`.

2. Open the frontend by opening `frontend/index.html` in your browser, or visit the URL served by the backend if it serves static files.

3. Interact with the app:

- Register or use the sample demo user
- Submit daily metrics via the frontend form
- Request AI plans from the "Generate Plan" action
- View metric summaries and history
---

## Project Structure

```
AI_Health_Fitness_Tracker/
├── backend/
│   ├── app.py          # Flask server and API routes
│   ├── ai_service.py   # AI recommendation adapter
│   └── models.py       # SQLAlchemy models and DB helpers
├── frontend/
│   ├── index.html
│   └── js/
│       └── main.js
├── instance/           # runtime data (SQLite DB)
├── requirements.txt
├── run.bat
└── README.md
```

### File Descriptions

- `backend/app.py`: Flask REST API for metrics, auth, and AI endpoints
- `backend/ai_service.py`: Generates or proxies AI recommendations
- `backend/models.py`: Database models and helpers
- `frontend/index.html`: Minimal client UI to log and view metrics
- `requirements.txt`: Python dependencies
---

## How It Works

1. User registers and stores profile data (age, weight, height, fitness goal).
2. Frontend sends daily metrics to `POST /api/metrics`.
3. Backend stores metrics in SQLite and returns simple summaries.
4. When a plan is requested, `POST /api/ai/plan` calls `ai_service.py` which returns a JSON plan based on profile and recent metrics. The AI adapter can be swapped for an external API.

### AI Adapter

The AI logic is intentionally pluggable. By default `ai_service.py` uses simple heuristic calculations (BMR-based caloric estimates plus templated meal/workout suggestions). Replace or extend it to call a cloud LLM or custom model.
---

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit small, focused changes with descriptive messages
4. Open a Pull Request targeting `main`

---

## License

No license file is included by default. Add a `LICENSE` (for example MIT) if you want to make the project open-source.
---

## Author

**Bhagavathimurugesan816** — author and maintainer

## Support

If you have questions or find issues, open an issue in this repository.

---

## Acknowledgments

- Built with Flask and SQLAlchemy
- Inspired by common health & fitness heuristics and AI recommendation patterns
---

File updated and authored for a clearer developer onboarding experience.
