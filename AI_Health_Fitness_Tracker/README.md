# AI-Based Health and Fitness Tracking System

## Project Overview
This project is an AI-powered platform for tracking daily fitness metrics and providing intelligent recommendations for diet, workouts, and overall health. It was designed to be simple, executable out-of-the-box, and features a responsive modern UI.

## 1. System Architecture
The project follows a standard 3-tier Client-Server architecture:
- **Frontend (Client Tier)**: HTML5, CSS3, Vanilla JavaScript. Handles user interactions and communicates with the backend via REST APIs.
- **Backend (Application Tier)**: Python with Flask. Handles business logic, authentication, AI recommendation generation, and database interactions.
- **Database (Data Tier)**: SQLite via SQLAlchemy. Chosen for ease of use and zero-configuration setup for demonstration.

## 2. Database Design
**User Table**
- `id` (PK), `username`, `email`, `password_hash`, `age`, `weight_kg`, `height_cm`, `fitness_goal`.

**DailyMetric Table**
- `id` (PK)
- `user_id` (FK to User)
- `date`, `steps`, `calories_burned`, `water_ml`, `sleep_hours`, `workout_mins`

## 3. Step-by-Step Algorithm
1. **User Registration/Login**: User credentials are encrypted and stored. On login, a JWT token is generated.
2. **Data Logging**: The user submits daily metrics (steps, water, sleep). The frontend sends a POST request to `/api/metrics`.
3. **Data Storage**: Backend verifies the JWT token, extracts `user_id`, and upserts the metric row for the current date.
4. **AI Diet/Workout Generation**:
   - The user requests a plan.
   - The backend retrieves the user's demographic data (weight, fitness goal).
   - An intelligent algorithmic AI proxy recalculates caloric needs (e.g., `base_calories = weight * 24`, adjusting +/- 500 for loss/gain).
   - The plan is structured as a JSON payload and returned to the frontend.
5. **Chatbot Processing**: The user inputs a health query. The backend processes the query for keywords and returns context-aware AI responses.

## 4. Sample Inputs and Outputs
**Sample Input (Registration):**
- Username: `john_doe`
- Goal: `Weight Loss`
- Weight: `85kg`

**Sample Output (AI Diet Plan JSON generated internally):**
```json
{
  "title": "Personalized High Protein, Low Carb",
  "target_calories": 1540,
  "meals": {
    "breakfast": "Oatmeal with berries and a scoop of protein powder.",
    "lunch": "Grilled chicken salad with light vinaigrette.",
    "dinner": "Baked salmon with steamed broccoli and quinoa.",
    "snacks": "A handful of almonds or an apple."
  },
  "tip": "Remember to drink at least 2.5 liters of water daily!"
}
```

## How to Run
1. Ensure **Python 3** is installed on your computer.
2. Double click the `run.bat` file in the main folder.
3. The script will automatically install dependencies, start the backend server, and open the tracking system in your browser.
