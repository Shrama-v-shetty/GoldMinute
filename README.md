# 🏥 GoldMinute

**Every Second Counts, Every Life Matters**

GoldMinute is an AI-powered emergency response system designed to reduce emergency response time by connecting patients, ambulances, hospitals, and AI assistance through a single platform.

## ✨ Features

### 👤 Citizen Module
- User Registration & Login
- Anonymous emergency reporting
- Request ambulance during emergencies
- View emergency status
- QR-based Medical Profile
- AI Companion for first-aid guidance
- Upload injury images for AI analysis (LLaVA + Ollama)

### 🚑 Ambulance Module
- View assigned emergency requests
- Accept emergency requests
- Pick up patient
- Mark arrival at hospital
- View patient medical profile
- Generate emergency report
- Direct patient calling support

### 🏥 Hospital Module
- Receive incoming emergency notifications
- View patient details
- Accept emergency admissions
- Access patient QR medical report
- Update emergency status

### 🤖 AI Companion
- Powered by Ollama (Llama 3)
- Answers emergency and health-related questions
- Supports image-based injury analysis using LLaVA
- Provides first-aid guidance before medical help arrives

## 🛠 Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- MongoDB Compass

### AI
- Ollama
- Llama 3
- LLaVA Vision Model

### Other Technologies
- QR Code Generation
- Multer (Image Upload)
- Nodemailer
- REST APIs

## 📂 Project Structure

```
GoldMinute/
│
├── Frontend/
│   ├── Citizen
│   ├── Hospital
│   ├── Ambulance
│   └── AI Companion
│
├── Backend/
│   ├── Routes
│   ├── Models
│   ├── Controllers
│   ├── uploads/
│   └── server.js
│
└── README.md
```

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/Shrama-v-shetty/GoldMinute.git
```

### Backend

```bash
cd Backend
npm install
```

### Start MongoDB

Make sure MongoDB is running locally.

### Start Ollama

Install Ollama and pull the required models:

```bash
ollama pull llama3
ollama pull llava
```

Run Ollama:

```bash
ollama serve
```

### Start Server

```bash
node server.js
```

### Open Frontend

Open the HTML files using Live Server or any local web server.

## 📸 Screenshots

Add screenshots of:
- Home Page
- Citizen Dashboard
- Ambulance Dashboard
- Hospital Dashboard
- AI Companion
- QR Medical Profile

## 🔮 Future Enhancements

- Live ambulance GPS tracking
- Video consultation with doctors
- Voice-enabled AI assistant
- Multilingual AI support
- Cloud deployment
- Real-time notifications using WebSockets

## 👩‍💻 Author

**Shrama V Shetty**

Computer Science Engineering Student

GitHub: https://github.com/Shrama-v-shetty

---

**GoldMinute**
### *Every Second Counts, Every Life Matters.*
