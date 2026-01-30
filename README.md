# MindMates
MindMates – Smart Emergency Medical Response System .It is role-based emergency medical response web platform that helps report road accidents quickly, guides bystanders, alerts hospitals in advance, and supports faster ambulance response during the critical golden hour.
Project name:MindMates
Project Statement ID:CS05TS
Team Name:MindMates
College name:St Joseph Engineering College,Vamanjoor Mangalore.

### Problem Statement :

Road accidents are a major cause of injury and death. In many cases, lives are lost not because medical care is unavailable, but because:

- Accident reporting is delayed
- Bystanders panic and are unsure how to help
- Ambulances are dispatched late
- Hospitals are not prepared when patients arrive

These delays during the *golden hour* significantly reduce survival chances. There is a strong need for a *fast, reliable, and privacy-safe software-based system* that supports emergency response and decision-making.

 ### Proposed Solution

MindMates provides a *single web-based platform* with *two role-based experiences, supported by a **local AI chatbot* for real-time guidance.

### 👤 Citizen / User Experience
- Calm and simple interface for emergency situations
- One-click road accident reporting
- Automatic location capture
- Easy questions to assess injury severity
- Step-by-step guidance on what to do until help arrives
- Real-time updates on ambulance dispatch and arrival
- A local AI-powered chatbot that provides emergency instructions and reassurance

### 🏥 Hospital Experience
- Dedicated dashboard for hospital staff
- Real-time accident alerts
- Visibility of accident severity, location, and estimated arrival time
- Early preparation of medical teams and facilities
- Better coordination with emergency services

This role-based design ensures clarity, security, and faster response for all stakeholders.

---

## 🤖 AI Chatbot Using Ollama (Local LLM)

MindMates integrates a *locally hosted AI chatbot using Ollama*, ensuring:

- No dependency on external cloud APIs
- Better data privacy during sensitive emergencies
- Faster response with offline/local processing
- Cost-effective and scalable deployment

### Chatbot Capabilities:
- Guides users during emergencies (first-aid steps, safety instructions)
- Answers common emergency-related questions
- Reassures users to reduce panic
- Explains system status (ambulance dispatched, ETA, hospital assigned)

The chatbot acts as a *digital first responder*, supporting users until professional help arrives.

---

## 🌟 Innovation and Creativity

- *Role-based emergency platform* for citizens and hospitals
- *Human-centered emergency design* focused on reducing panic
- *Local AI chatbot (Ollama)* for privacy-safe assistance
- *Digital first responder concept*
- *Hospital pre-alert system* for early medical preparation
- Intelligent coordination without relying on hardware or IoT

The innovation lies in combining *software intelligence, AI assistance, and usability* to improve emergency outcomes.

---

## ⚙️ Technical Complexity & Technology Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### AI Component
- Ollama (local large language model)

### Core System Concepts
- Role-based access (User / Hospital)
- Emergency reporting and prioritization
- Local AI chatbot for guided assistance
- Real-time dashboards for hospitals

The project demonstrates a *full-stack system with AI integration*, suitable for real-world scaling.

---

## 🎯 Usability and Impact

### Usability
- Simple interface usable during panic situations
- Minimal input required
- Clear dashboards for hospital staff
- AI chatbot available at all times
- Works entirely on local infrastructure

### Impact
- Faster accident reporting
- Reduced ambulance dispatch delay
- Early hospital readiness
- Improved golden hour utilization
- Privacy-safe AI assistance
- Potential to save lives through better coordination

MindMates is designed as a *social-impact-driven emergency response solution*.

---

## 🧭 Application Flow Overview

1. User opens the MindMates website
2. Logs in or reports an emergency
3. Accident details and location are submitted
4. Severity is identified and prioritized
5. Hospital receives a real-time alert
6. Medical teams prepare in advance
7. User receives guidance through the AI chatbot
8. Ambulance reaches faster and treatment begins immediately

---

## 🛠️ Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed or accessible
- Ollama installed locally
- A web browser

### Installation Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/nikhithagowda945-pixel/MindMates.git


2.Navigate to the project directory:
Copy code
cd mindmates
Install dependencies:
npm install
3.Start Ollama and load a model:
ollama run llama3
4.Start the server:
npm start
5.Open the application in your browser

http://localhost:3000
