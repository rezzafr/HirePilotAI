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

## 📊 Candidate Dashboard

![Hiring dashboard](screenshots/01-dashboard.png)

The hiring overview for the open role. The top band shows the role taken from the job description next to the average match dial, followed by key stats and candidate cards with match score, experience, recommendation and location.

---

## 🔎 Candidate Search

![Searching candidates](screenshots/02-dashboard-search.png)

The search box filters candidates as you type, by name, role, location or skill.

---

## 📤 Resume Upload

![Resume upload](screenshots/03-upload.png)

Upload a PDF or DOCX resume and review the job description it will be scored against. The file is sent to the FastAPI backend for AI processing.

---

## ⏳ Analyzing

![Analyzing a resume](screenshots/04-loading.png)

While Gemini reads the resume against the job description, a loading overlay is shown. The candidate is added to the dashboard when the analysis finishes.

---

## 🧠 AI Resume Analysis

![Candidate analysis](screenshots/05-analysis.png)

Each candidate gets a resume match dial, a summary, strengths, missing skills and a hiring recommendation.

---

## 🤖 AI Interview Question Generator

![Interview questions](screenshots/06-interview.png)

Generates technical and behavioural questions tailored to the candidate and the job description. Each question includes its purpose and an expected answer.

---

## 📑 Candidate Report

![Candidate report](screenshots/07-reports.png)

A one-page hiring report with the summary, match score, recommendation, strengths and missing skills, downloadable as a file.

---

## 📱 Mobile

<img src="screenshots/08-mobile-dashboard.png" alt="Dashboard on mobile" width="320">

On small screens the dashboard stacks into a single column.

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

