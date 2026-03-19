// API Base URL
const API_URL = 'http://127.0.0.1:5000/api';

// State
let token = localStorage.getItem('fitai_token');
let user = null;

// DOM Elements
const authView = document.getElementById('auth-view');
const dashboardView = document.getElementById('dashboard-view');
const authError = document.getElementById('auth-error');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    if (token) {
        fetchProfile();
    }
});

// --- UI Navigation ---

function switchAuthTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.add('hidden');
    authError.innerText = '';

    if (tab === 'login') {
        document.querySelectorAll('.tab')[0].classList.add('active');
        document.getElementById('login-form').classList.remove('hidden');
    } else {
        document.querySelectorAll('.tab')[1].classList.add('active');
        document.getElementById('register-form').classList.remove('hidden');
    }
}

function switchDashboardTab(tabId) {
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.dash-section').forEach(el => el.classList.add('hidden'));

    event.currentTarget.classList.add('active');
    document.getElementById(`${tabId}-section`).classList.remove('hidden');
}

function showDashboard() {
    authView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    document.getElementById('user-display-name').innerText = user.username;
    fetchMetrics();
}

function logout() {
    localStorage.removeItem('fitai_token');
    token = null;
    user = null;
    dashboardView.classList.add('hidden');
    authView.classList.remove('hidden');
    switchAuthTab('login');
}

// --- API Calls (Auth) ---

async function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (res.ok) {
            token = data.token;
            user = data.user;
            localStorage.setItem('fitai_token', token);
            showDashboard();
        } else {
            authError.innerText = data.message;
        }
    } catch (err) {
        authError.innerText = "Connection error. Is the backend running?";
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const payload = {
        username: document.getElementById('reg-username').value,
        email: document.getElementById('reg-email').value,
        password: document.getElementById('reg-password').value,
        age: parseInt(document.getElementById('reg-age').value) || null,
        weight_kg: parseFloat(document.getElementById('reg-weight').value) || null,
        height_cm: parseFloat(document.getElementById('reg-height').value) || null,
        fitness_goal: document.getElementById('reg-goal').value
    };

    try {
        const res = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (res.ok) {
            switchAuthTab('login');
            authError.style.color = "var(--green)";
            authError.innerText = "Registration successful! Please login.";
            setTimeout(() => { authError.style.color = "var(--red)"; authError.innerText = ""; }, 3000);
        } else {
            authError.innerText = data.message;
        }
    } catch (err) {
        authError.innerText = "Connection error. Is the backend running?";
    }
}

async function fetchProfile() {
    try {
        const res = await fetch(`${API_URL}/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
            user = await res.json();
            showDashboard();
        } else {
            logout(); // Token invalid
        }
    } catch (err) {
        console.error(err);
    }
}

// --- API Calls (Metrics) ---

async function fetchMetrics() {
    try {
        const res = await fetch(`${API_URL}/metrics`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        if (data && data.length > 0) {
            const today = data[0];
            document.getElementById('stat-steps').innerText = today.steps.toLocaleString();
            document.getElementById('stat-calories').innerText = today.calories_burned.toLocaleString() + ' kcal';
            document.getElementById('stat-water').innerText = today.water_ml.toLocaleString() + ' ml';
            document.getElementById('stat-sleep').innerText = today.sleep_hours + ' hrs';
            
            // Populate table
            const tbody = document.getElementById('history-list');
            tbody.innerHTML = '';
            data.forEach(m => {
                tbody.innerHTML += `
                    <tr>
                        <td>${m.date}</td>
                        <td>${m.steps}</td>
                        <td>${m.calories_burned}</td>
                        <td>${m.water_ml}</td>
                        <td>${m.sleep_hours}</td>
                        <td>${m.workout_mins} mins</td>
                    </tr>
                `;
            });
        }
    } catch (err) {
        console.error("Error fetching metrics", err);
    }
}

async function submitMetrics(e) {
    e.preventDefault();
    const payload = {
        steps: parseInt(document.getElementById('metric-steps').value) || 0,
        calories_burned: parseInt(document.getElementById('metric-calories').value) || 0,
        water_ml: parseInt(document.getElementById('metric-water').value) || 0,
        sleep_hours: parseFloat(document.getElementById('metric-sleep').value) || 0,
        workout_mins: parseInt(document.getElementById('metric-workout').value) || 0
    };

    try {
        const res = await fetch(`${API_URL}/metrics`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify(payload)
        });
        if (res.ok) {
            closeMetricModal();
            fetchMetrics();
            e.target.reset(); // clear form
        }
    } catch (err) {
        console.error("Error updating metrics", err);
    }
}

// --- AI Tools ---

async function generateDiet() {
    const resDiv = document.getElementById('diet-result');
    const btn = document.getElementById('diet-btn');
    btn.innerText = "Generating...";
    resDiv.classList.remove('hidden');
    resDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing profile and creating plan...';

    try {
        const res = await fetch(`${API_URL}/ai/diet`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        resDiv.innerHTML = `
            <h4 class="text-primary">${data.title}</h4>
            <p><strong>Target Calories:</strong> ${data.target_calories} kcal/day</p>
            <hr style="border:0; height:1px; background:var(--card-border); margin:10px 0;">
            <p><strong>Breakfast:</strong> ${data.meals.breakfast}</p>
            <p><strong>Lunch:</strong> ${data.meals.lunch}</p>
            <p><strong>Dinner:</strong> ${data.meals.dinner}</p>
            <p><strong>Snacks:</strong> ${data.meals.snacks}</p>
            <p class="text-green mt-1"><em>💡 Tip: ${data.tip}</em></p>
        `;
    } catch (err) {
        resDiv.innerText = "Error generating diet. Please try again.";
    }
    btn.innerText = "Regenerate Diet Plan";
}

async function generateWorkout() {
    const resDiv = document.getElementById('workout-result');
    const btn = document.getElementById('workout-btn');
    btn.innerText = "Generating...";
    resDiv.classList.remove('hidden');
    resDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing profile and creating schedule...';

    try {
        const res = await fetch(`${API_URL}/ai/workout`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        let routineHtml = data.schedule.map(day => `<li>${day}</li>`).join('');
        resDiv.innerHTML = `
            <h4 class="text-primary">${data.title}</h4>
            <p><strong>Duration:</strong> ${data.duration_weeks} Weeks Phase</p>
            <hr style="border:0; height:1px; background:var(--card-border); margin:10px 0;">
            <ul style="padding-left: 20px;">
                ${routineHtml}
            </ul>
        `;
    } catch (err) {
        resDiv.innerText = "Error generating workout. Please try again.";
    }
    btn.innerText = "Regenerate Workout Plan";
}

// AI Chatbot
function handleChatKey(e) {
    if (e.key === 'Enter') sendChat();
}

async function sendChat() {
    const inputField = document.getElementById('chat-input');
    const query = inputField.value.trim();
    if (!query) return;

    const chatBox = document.getElementById('chat-box');
    
    // Add user message
    chatBox.innerHTML += `<div class="msg user"><div class="msg-content">${query}</div></div>`;
    inputField.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    // Loading indicator
    const typingId = 'typing-' + Date.now();
    chatBox.innerHTML += `<div class="msg bot" id="${typingId}"><div class="msg-content"><i class="fas fa-ellipsis-h fa-fade"></i></div></div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const res = await fetch(`${API_URL}/ai/chat`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ query })
        });
        const data = await res.json();
        
        // Remove typing indicator and add response
        document.getElementById(typingId).remove();
        chatBox.innerHTML += `<div class="msg bot"><div class="msg-content">${data.response}</div></div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    } catch (err) {
        document.getElementById(typingId).remove();
        chatBox.innerHTML += `<div class="msg bot"><div class="msg-content text-red">Connection error.</div></div>`;
    }
}

// --- Modal Functions ---
function openMetricModal() {
    document.getElementById('metric-modal').classList.add('show');
}
function closeMetricModal() {
    document.getElementById('metric-modal').classList.remove('show');
}
