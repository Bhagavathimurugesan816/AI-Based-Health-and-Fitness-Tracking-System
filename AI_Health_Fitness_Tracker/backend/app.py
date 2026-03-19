from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from models import db, User, DailyMetric
import ai_service
from datetime import datetime

app = Flask(__name__)
CORS(app) # Allow frontend to communicate

# Configure SQLite database
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///health.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'super-secret-fitness-key-develop' # In production, use environment variable

db.init_app(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)

# Initialize Database
with app.app_context():
    db.create_all()

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    if User.query.filter_by(username=data.get('username')).first():
        return jsonify({"message": "Username already exists"}), 400
    if User.query.filter_by(email=data.get('email')).first():
        return jsonify({"message": "Email already exists"}), 400
    
    hashed_password = bcrypt.generate_password_hash(data.get('password')).decode('utf-8')
    
    new_user = User(
        username=data.get('username'),
        email=data.get('email'),
        password_hash=hashed_password,
        age=data.get('age'),
        weight_kg=data.get('weight_kg'),
        height_cm=data.get('height_cm'),
        fitness_goal=data.get('fitness_goal')
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"message": "User registered successfully"}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    user = User.query.filter_by(username=data.get('username')).first()
    if user and bcrypt.check_password_hash(user.password_hash, data.get('password')):
        access_token = create_access_token(identity=str(user.id))
        return jsonify({
            "token": access_token,
            "user": {
                "id": user.id,
                "username": user.username,
                "goal": user.fitness_goal
            }
        }), 200
    return jsonify({"message": "Invalid credentials"}), 401

@app.route('/api/profile', methods=['GET'])
@jwt_required()
def get_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404
        
    return jsonify({
        "username": user.username,
        "email": user.email,
        "age": user.age,
        "weight_kg": user.weight_kg,
        "height_cm": user.height_cm,
        "fitness_goal": user.fitness_goal
    }), 200

@app.route('/api/metrics', methods=['POST', 'GET'])
@jwt_required()
def handle_metrics():
    user_id = get_jwt_identity()
    today = datetime.utcnow().date()
    
    if request.method == 'POST':
        data = request.json
        metric = DailyMetric.query.filter_by(user_id=user_id, date=today).first()
        if not metric:
            metric = DailyMetric(user_id=user_id, date=today)
            db.session.add(metric)
            
        # Add new values to existing values or set them
        metric.steps = (metric.steps or 0) + int(data.get('steps', 0))
        metric.calories_burned = (metric.calories_burned or 0) + int(data.get('calories_burned', 0))
        metric.water_ml = (metric.water_ml or 0) + int(data.get('water_ml', 0))
        metric.sleep_hours = data.get('sleep_hours', metric.sleep_hours) # sleep is usually set once
        metric.workout_mins = (metric.workout_mins or 0) + int(data.get('workout_mins', 0))
        
        db.session.commit()
        return jsonify({
            "message": "Metrics updated", 
            "date": str(today),
            "current": {
                "steps": metric.steps,
                "calories_burned": metric.calories_burned,
                "water_ml": metric.water_ml,
                "sleep_hours": metric.sleep_hours,
                "workout_mins": metric.workout_mins
            }
        }), 200
        
    elif request.method == 'GET':
        metrics = DailyMetric.query.filter_by(user_id=user_id).order_by(DailyMetric.date.desc()).limit(7).all()
        result = []
        for m in metrics:
            result.append({
                "date": str(m.date),
                "steps": m.steps,
                "calories_burned": m.calories_burned,
                "water_ml": m.water_ml,
                "sleep_hours": m.sleep_hours,
                "workout_mins": m.workout_mins
            })
        return jsonify(result), 200

@app.route('/api/ai/diet', methods=['GET'])
@jwt_required()
def get_diet():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    profile = {
        "weight_kg": user.weight_kg,
        "fitness_goal": user.fitness_goal
    }
    plan = ai_service.generate_diet_plan(profile)
    return jsonify(plan), 200

@app.route('/api/ai/workout', methods=['GET'])
@jwt_required()
def get_workout():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    profile = {
        "fitness_goal": user.fitness_goal
    }
    plan = ai_service.generate_workout_plan(profile)
    return jsonify(plan), 200

@app.route('/api/ai/chat', methods=['POST'])
@jwt_required()
def chat():
    # Adding an endpoint to connect to the chatbot
    # user_id = get_jwt_identity()
    data = request.json
    query = data.get('query', '')
    response = ai_service.chatbot_response(query)
    return jsonify({"response": response}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
