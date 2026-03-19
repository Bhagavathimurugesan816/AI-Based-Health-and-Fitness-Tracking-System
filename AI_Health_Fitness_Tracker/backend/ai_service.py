import random

# For demonstration and as a reliable fallback, we'll use a mocked AI approach
# which still uses algorithms tailored to the user profile.
# In a real environment, you'd integrate OpenAI or HuggingFace here.

def generate_diet_plan(user_profile):
    """
    Generates a diet plan based on user profile.
    Uses an AI API if configure, otherwise falls back to algorithmic generation.
    """
    goal = user_profile.get('fitness_goal', 'General Fitness').lower()
    weight = user_profile.get('weight_kg', 70)
    if not weight:
        weight = 70
    
    # Mock AI logic based on demographic
    base_calories = weight * 24
    if 'loss' in goal:
        target_calories = base_calories - 500
        plan = "High Protein, Low Carb"
        breakfast = "Oatmeal with berries and a scoop of protein powder."
        lunch = "Grilled chicken salad with light vinaigrette."
        dinner = "Baked salmon with steamed broccoli and quinoa."
    elif 'gain' in goal:
        target_calories = base_calories + 500
        plan = "High Protein, High Carb (Surplus)"
        breakfast = "4 scrambled eggs, 2 slices whole wheat toast, avocado."
        lunch = "Large chicken breast, 1 cup brown rice, black beans."
        dinner = "Steak, roasted sweet potatoes, asparagus."
    else:
        target_calories = base_calories
        plan = "Balanced Diet"
        breakfast = "Greek yogurt with honey and nuts."
        lunch = "Turkey wrap with plenty of veggies."
        dinner = "Chicken stir-fry with mixed vegetables."

    return {
        "title": f"Personalized {plan}",
        "target_calories": int(target_calories),
        "meals": {
            "breakfast": breakfast,
            "lunch": lunch,
            "dinner": dinner,
            "snacks": "A handful of almonds or an apple."
        },
        "tip": "Remember to drink at least 2.5 liters of water daily!"
    }


def generate_workout_plan(user_profile):
    """
    Generates a workout plan based on user profile.
    """
    goal = user_profile.get('fitness_goal', 'General Fitness').lower()
    
    if 'loss' in goal:
        routine = [
            "Day 1: 30 min brisk walk + 15 min HIIT",
            "Day 2: Full body circuit (Bodyweight)",
            "Day 3: 45 min cycling or swimming",
            "Day 4: Rest or active recovery (yoga)",
            "Day 5: 20 min HIIT + Core workout",
            "Day 6: 45 min light cardio",
            "Day 7: Rest"
        ]
    elif 'gain' in goal:
        routine = [
            "Day 1: Chest & Triceps (Hypertrophy)",
            "Day 2: Back & Biceps (Hypertrophy)",
            "Day 3: Rest",
            "Day 4: Legs & Core",
            "Day 5: Shoulders & Arms",
            "Day 6: Full Body light compound movements",
            "Day 7: Rest"
        ]
    else:
        routine = [
            "Day 1: 30 min Jog",
            "Day 2: Upper Body Strength",
            "Day 3: 30 min Cycling",
            "Day 4: Lower Body Strength",
            "Day 5: Active Recovery / Stretching",
            "Day 6: Full Body Workout",
            "Day 7: Rest"
        ]

    return {
        "title": f"Custom Workout Routine for {goal.title()}",
        "duration_weeks": 4,
        "schedule": routine
    }

def chatbot_response(user_query, user_profile=None):
    """
    Simulates a smart fitness chatbot answering questions.
    """
    query = user_query.lower()
    responses = [
        "Hydration is key! Try to drink at least 8 glasses of water a day.",
        "Consistency matters more than intensity. Keep showing up!",
        "Make sure you're getting 7-8 hours of sleep for optimal recovery.",
        "Protein is essential for muscle repair. Try adding some lean protein to every meal."
    ]
    
    if "water" in query or "drink" in query:
        return "You should aim for about 35ml of water per kg of body weight!"
    if "lose weight" in query or "fat" in query:
        return "To lose weight, you need a caloric deficit. Focus on nutrient-dense foods and regular cardio/strength training."
    if "muscle" in query or "gain" in query:
        return "To gain muscle, ensure you eat in a slight caloric surplus, get enough protein (1.6-2g per kg), and lift heavy!"
    if "sleep" in query:
        return "Poor sleep can hinder your fitness progress. Aim for 7-9 hours and keep a regular sleep schedule."
    if "calories" in query:
        return "Calories are the energy your body uses. Track them to ensure you meet your specific fitness goals."
    
    return random.choice(responses)
