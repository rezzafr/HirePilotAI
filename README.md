# 🚀 HirePilot AI

> AI-powered recruitment platform that analyzes resumes, generates interview questions using Google Gemini AI, and assists recruiters in making faster, smarter hiring decisions.

---

## 📖 Overview

HirePilot AI is an intelligent recruitment assistant designed to simplify the hiring process.

Instead of manually reviewing resumes and preparing interview questions, recruiters can upload a candidate's resume and receive:

- 📄 AI Resume Analysis
- 🎯 Resume Match Score
- 💼 Skills & Experience Extraction
- 🤖 AI-generated Interview Questions
- 📊 Hiring Recommendation
- 📑 Candidate Report

Built using **FastAPI**, **JavaScript**, and **Google Gemini AI**.

---

# ✨ Features

## 📤 Resume Upload

- Upload PDF resumes
- Automatically extract candidate information
- Parse skills, education and work experience

---

## 🧠 AI Resume Analysis

HirePilot AI evaluates:

- Resume Match Score
- Technical Skills
- Soft Skills
- Work Experience
- Education
- Strengths
- Weaknesses
- Overall Recommendation

---

## 🤖 AI Interview Generator

Generate personalized interview questions based on:

- Resume
- Job Description
- Skills
- Experience

Questions include:

- Technical Questions
- Behavioural Questions

Each question contains:

- Why ask this?
- Expected Answer

---

## 📊 Candidate Dashboard

Manage multiple candidates in one place.

Features include:

- Candidate cards
- Match score
- Recommendation
- Experience
- Quick navigation

---

## 📑 Reports

Automatically generate hiring reports including:

- Executive Summary
- Resume Match
- Strengths
- Weaknesses
- Recommendation

---

# 🖼 Screenshots

## Dashboard

> *(Insert screenshot here)*

![Dashboard](screenshots/dashboard.png)

---

## Resume Analysis

> *(Insert screenshot here)*

![Analysis](screenshots/analysis.png)

---

## AI Interview Generator

> *(Insert screenshot here)*

![Interview](screenshots/interview.png)

---

## Candidate Report

> *(Insert screenshot here)*

![Report](screenshots/report.png)

---

# 🏗 System Architecture

```
Resume PDF
      │
      ▼
 FastAPI Backend
      │
      ▼
Google Gemini AI
      │
      ▼
AI Analysis
      │
      ├── Resume Match
      ├── Skills
      ├── Recommendation
      └── Interview Questions
      │
      ▼
Frontend Dashboard
```

---

# 💻 Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- FastAPI
- Python

### AI

- Google Gemini 2.5 Flash

### Others

- REST API
- JSON
- Git
- GitHub

---

# 📂 Project Structure

```
HirePilotAI2026
│
├── backend
│   ├── main.py
│   ├── requirements.txt
│   └── ...
│
├── frontend
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── ...
│
├── README.md
└── .gitignore
```

---

# ⚙ Installation

## 1 Clone Repository

```bash
git clone https://github.com/rezzafr/HirePilotAI2026.git
```

---

## 2 Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

---

## 3 Frontend

Open

```
frontend/index.html
```

or run using VS Code Live Server.

---

# 🔄 Workflow

```
Upload Resume
      │
      ▼
Extract Resume Data
      │
      ▼
Gemini AI Analysis
      │
      ▼
Candidate Evaluation
      │
      ▼
Interview Question Generation
      │
      ▼
Hiring Recommendation
```

---

# 🎯 Future Improvements

- Authentication
- Database integration
- Candidate comparison
- Email interview invitations
- ATS integration
- AI interview scoring
- Voice interview assistant

---



# 🏆 Hackathon Project

Developed for an AI-powered recruitment hackathon.

HirePilot AI demonstrates how Generative AI can streamline recruitment by reducing manual effort while improving hiring quality.
