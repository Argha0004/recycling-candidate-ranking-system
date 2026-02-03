# ♻️ Recycling Candidate Ranking System

A full-stack web application that evaluates, scores, and ranks recycling
candidates based on their experience, skills, and evaluation criteria.\
The system displays a real-time leaderboard powered by a Node.js backend
and a React + Mantine frontend.

------------------------------------------------------------------------

## 📌 Project Overview

The **Recycling Candidate Ranking System** automates the process of: -
Generating candidate profiles - Evaluating candidates using predefined
logic - Ranking candidates based on total scores - Displaying results in
a clean, responsive leaderboard UI

This project demonstrates **backend API development**, **database
integration**, and **frontend data visualization**.

------------------------------------------------------------------------

## 🚀 Features

-   Generate candidates using scripts
-   Store candidates and evaluations in MySQL
-   Compute total evaluation scores
-   Rank candidates automatically
-   REST API to fetch rankings
-   React frontend with Mantine UI
-   Dark-theme modern UI
-   Real-time data fetch from backend

------------------------------------------------------------------------

## 🛠️ Tech Stack

### Backend

-   Node.js
-   Express.js
-   MySQL
-   Faker.js
-   dotenv

### Frontend

-   React (Vite)
-   Mantine UI
-   Fetch API
-   JavaScript (ES6+)

------------------------------------------------------------------------

## 📂 Project Structure

recycling-candidate-ranking-system/
│
├── ai-prompts/
│ └── evaluation-prompts.md
│
├── backend/
│ ├── db/
│ ├── generator/
│ │ ├── generateCandidates.js
│ │ └── generateEvaluations.js
│ ├── .env
│ ├── index.js
│ ├── package.json
│ └── README.md
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ └── Leaderboard.jsx
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── index.html
│ ├── package.json
│ └── vite.config.js
│
├── screenshots/
│
├── .gitignore
└── README.md

------------------------------------------------------------------------

## ⚙️ How to Run the Project

### 1️⃣ Backend Setup

\`\`\`bash 
cd backend 
npm install 
node index.js 
Backend runs on: http://localhost:5000

### 2️⃣ Frontend Setup 
cd frontend 
npm install 
npm run dev 
Frontend runs on: http://localhost:5173

------------------------------------------------------------------------
### 🔗 API Endpoints 
Method              Endpoint            Description 
 GET                /rankings          Fetch ranked candidate list 
 
### 📸 Screenshots All screenshots of:

Backend API running

Database tables

Frontend leaderboard UI

are available in the /screenshots folder.

### 🧪 Sample Output 
The leaderboard displays:

Rank

Candidate Name

Years of Experience

Skills

Total Score

Data is fetched dynamically from the backend API.

### ✅ Project Status 
Module Status Backend API        ✔️ Completed 
Database                         ✔️Completed 
Ranking Logic                    ✔️ Completed 
Frontend UI                      ✔️ Completed 
API Integration                  ✔️ Completed 


### 👤 Author Argha Dalal 
B.Tech (CSE) -- IoT, Cybersecurity & Blockchain


### 📄 License 
This project is created for academic and educational
purposes.

