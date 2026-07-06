# 🚀 HirePilot AI

> AI-powered recruitment platform that analyzes resumes, generates interview questions using Google Gemini AI, and helps recruiters make faster and smarter hiring decisions.

---

# 📖 Overview

HirePilot AI is an AI-powered recruitment assistant that streamlines the hiring process by automating resume analysis and interview preparation.

Recruiters simply upload a candidate's resume, and HirePilot AI will automatically:

* 📄 Analyze the resume
* 🎯 Calculate a Resume Match Score
* 💼 Extract technical and soft skills
* 🤖 Generate personalized interview questions
* 📊 Provide hiring recommendations
* 📑 Produce a candidate evaluation report

Built using **FastAPI**, **Google Gemini 2.5 Flash**, **HTML**, **CSS**, and **JavaScript**.

---

# 📸 Application Preview

## 🏠 Home Page

> <img width="943" height="467" alt="Screenshot 2026-07-05 230855" src="https://github.com/user-attachments/assets/d89958b6-2038-4a5c-8e3c-13f96a2d8b0f" />


Brief introduction page where recruiters can upload resumes and start the AI hiring process.

---

## 📤 Resume Upload

> <img width="944" height="469" alt="Screenshot 2026-07-05 230939" src="https://github.com/user-attachments/assets/ae48faa2-bf5d-44d0-a120-82b49d236d94" />
<img width="938" height="467" alt="Screenshot 2026-07-05 230920" src="https://github.com/user-attachments/assets/75a9cfe3-09ec-4430-89cc-230b2bf77f25" />


Supports PDF resume uploads and sends the file to the FastAPI backend for AI processing.

---

## 🧠 AI Resume Analysis

> <img width="944" height="469" alt="Screenshot 2026-07-05 230939" src="https://github.com/user-attachments/assets/ccfb17ba-4191-4b0a-934c-7d2ab1a83f33" />


The AI analyzes the uploaded resume and provides:

* Resume Match Score
* Technical Skills
* Soft Skills
* Education
* Work Experience
* Strengths
* Weaknesses
* Overall Recommendation

---

## 🤖 AI Interview Question Generator

> <img width="944" height="461" alt="Screenshot 2026-07-05 231251" src="https://github.com/user-attachments/assets/97231faf-3efb-444a-abca-39bc997ae885" />


Automatically generates interview questions based on:

* Resume
* Skills
* Experience
* Job Description

Each question includes:

* Why this question is asked
* Expected answer

---

## 📊 Candidate Dashboard

> **📷 Drag & Drop Dashboard screenshot here**

Displays candidate information in a clean dashboard with quick access to AI analysis and recommendations.

---

## 📑 Candidate Report

> <img width="940" height="470" alt="Screenshot 2026-07-05 231003" src="https://github.com/user-attachments/assets/c25cc6d5-8267-44d0-adc0-d3f0d6436218" />


Generates a professional hiring report summarizing the candidate's overall suitability.

---

# ✨ Features

### 📄 Resume Processing

* Upload PDF resumes
* Extract candidate information
* Parse education history
* Identify technical skills
* Extract work experience

### 🧠 AI Resume Analysis

* Resume Match Score
* Skills Evaluation
* Experience Analysis
* Education Review
* Strengths & Weaknesses
* Hiring Recommendation

### 🤖 AI Interview Question Generator

Generates:

* Technical Questions
* Behavioural Questions

Each question includes:

* Purpose
* Expected Answer

### 📊 Candidate Dashboard

* Candidate cards
* Resume Match Score
* Hiring Recommendation
* Experience summary
* Easy navigation

### 📑 AI Hiring Report

Automatically generates:

* Executive Summary
* Resume Match
* Skills Overview
* Strengths
* Weaknesses
* Final Recommendation

---

# 🏗️ System Architecture

```text
                Resume PDF
                     │
                     ▼
          FastAPI Backend (Python)
                     │
                     ▼
         Google Gemini 2.5 Flash AI
                     │
                     ▼
          AI Resume Processing
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
 Resume Score   Skill Analysis  Interview Questions
        │            │            │
        └────────────┼────────────┘
                     ▼
          Hiring Recommendation
                     │
                     ▼
           Frontend Dashboard
```

---

# 🔄 Workflow

```text
Upload Resume
      │
      ▼
Extract Resume Data
      │
      ▼
Gemini AI Analysis
      │
      ▼
Resume Evaluation
      │
      ▼
Interview Question Generation
      │
      ▼
Hiring Recommendation
      │
      ▼
Candidate Report
```

---

# 💻 Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript

## Backend

* Python
* FastAPI

## Artificial Intelligence

* Google Gemini 2.5 Flash

## APIs

* REST API
* JSON

## Development Tools

* Git
* GitHub
* VS Code

---

# 📂 Project Structure

```text
HirePilotAI2026
│
├── backend
│   ├── main.py
│   ├── requirements.txt
│
├── frontend
│   ├── index.html
│   ├── style.css
│   ├── app.js
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/rezzafr/HirePilotAI2026.git
```

## 2. Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

## 3. Frontend

Open:

```text
frontend/index.html
```

or launch using **VS Code Live Server**.

---

# 🎯 Future Improvements

* User Authentication
* Database Integration
* Candidate Comparison
* Email Interview Invitations
* ATS Integration
* AI Interview Scoring
* Voice Interview Assistant
* Recruiter Analytics Dashboard

---

# 🏆 Hackathon Project

HirePilot AI was developed for an AI-powered recruitment hackathon to demonstrate how Generative AI can simplify recruitment by automating resume screening, generating interview questions, and assisting recruiters in making faster, more consistent hiring decisions.

---

