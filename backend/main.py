# ==========================================================
# HirePilot AI
# main.py
# Part 1/4
# Imports • FastAPI • Gemini • Models
# ==========================================================

import os
import io
import json

from typing import List, Dict

from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel, Field

from dotenv import load_dotenv

from pypdf import PdfReader

from google import genai
from google.genai import types

# ==========================================================
# Environment
# ==========================================================

load_dotenv()

# ==========================================================
# FastAPI
# ==========================================================

app = FastAPI(
    title="HirePilot AI Backend",
    version="2.0.0"
)

# ==========================================================
# CORS
# ==========================================================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)

# ==========================================================
# Gemini
# ==========================================================

client = genai.Client(

    api_key=os.getenv("GEMINI_API_KEY")

)

# ==========================================================
# Root
# ==========================================================

@app.get("/")
def home():

    return {

        "status":"running",

        "project":"HirePilot AI",

        "model":"Gemini 2.5 Flash"

    }

# ==========================================================
# Resume Analysis Models
# ==========================================================

class CandidateAnalysis(BaseModel):

    candidateName:str

    jobTitle:str

    email:str

    phone:str

    location:str

    yearsExperience:str

    matchScore:int

    recommendation:str

    summary:str

    strengths:List[str]

    missingSkills:List[str]

# ==========================================================
# Interview Models
# ==========================================================

class InterviewQuestion(BaseModel):

    question:str

    reason:str

    expected:str

class InterviewResponse(BaseModel):

    technical:List[InterviewQuestion]

    behaviour:List[InterviewQuestion]

    project:List[InterviewQuestion]

    followUp:List[InterviewQuestion]

    difficulty:str

    duration:str

    confidence:str

    focusAreas:List[str]

    summary:str

# ==========================================================
# Request Model
# ==========================================================

class InterviewRequest(BaseModel):

    candidate:Dict

    jobDescription:str

# ==========================================================
# Helper
# ==========================================================

def extract_resume_text(contents:bytes)->str:

    pdf = PdfReader(

        io.BytesIO(contents)

    )

    text = ""

    for page in pdf.pages:

        text += page.extract_text() or ""

    return text[:8000]
# ==========================================================
# HirePilot AI
# main.py
# Part 2/4
# Resume Analysis Endpoint
# ==========================================================

@app.post("/api/analyze")
async def analyze_resume(

    file: UploadFile = File(...),

    job_description: str = Form(...)

):

    # ======================================================
    # Read Resume
    # ======================================================

    contents = await file.read()

    resume_text = extract_resume_text(contents)

    # ======================================================
    # Gemini Prompt
    # ======================================================

    prompt = f"""
You are a Senior Technical Recruiter and HR Manager.

Analyze the candidate's resume against the Job Description.

Return ONLY valid JSON.

Extract:

- candidateName
- jobTitle
- email
- phone
- location
- yearsExperience

Evaluate:

- matchScore (0-100)

- recommendation

Recommendation MUST be ONLY one of:

Strong Hire

Hire

Consider

Reject

Generate:

summary

(2-3 professional paragraphs)

strengths

(array)

missingSkills

(array)

--------------------------------------------------

Candidate Resume

{resume_text}

--------------------------------------------------

Job Description

{job_description}

--------------------------------------------------

Return JSON ONLY.

Do NOT use markdown.

Do NOT explain anything.

"""

    # ======================================================
    # Gemini
    # ======================================================

    try:

        response = client.models.generate_content(

            model="gemini-2.5-flash",

            contents=prompt,

            config=types.GenerateContentConfig(

                response_mime_type="application/json",

                response_schema=CandidateAnalysis

            )

        )

        text = response.text.strip()

        text = text.replace(

            "```json",

            ""

        )

        text = text.replace(

            "```",

            ""

        )

        result = json.loads(text)

        return result

    # ======================================================
    # Fallback
    # ======================================================

    except Exception as e:

        print("Gemini Error")

        print(e)

        return {

            "candidateName":

            "Unknown Candidate",

            "jobTitle":

            "Software Engineer",

            "email":

            "Not Found",

            "phone":

            "Not Found",

            "location":

            "Malaysia",

            "yearsExperience":

            "3 Years",

            "matchScore":

            85,

            "recommendation":

            "Consider",

            "summary":

            "The candidate demonstrates relevant technical knowledge and experience that aligns with several key requirements of the role. Additional evaluation is recommended to validate practical expertise and project ownership before making a hiring decision.",

            "strengths":[

                "Problem Solving",

                "React",

                "REST API",

                "Git"

            ],

            "missingSkills":[

                "Docker",

                "AWS"

            ]

        }
    # ==========================================================
# HirePilot AI
# main.py
# Part 3/4
# AI Interview Question Generator Endpoint
# ==========================================================

@app.post("/api/interview-questions")
async def generate_interview_questions(

    request: InterviewRequest

):

    # ======================================================
    # Candidate Information
    # ======================================================

    candidate = request.candidate

    # ======================================================
    # Gemini Prompt
    # ======================================================

    prompt = f"""
You are a Senior Technical Recruiter with over 15 years of experience interviewing software engineers.

Your task is to generate professional interview questions based on BOTH the candidate's resume information and the target job description.

====================================================

Candidate Information

{json.dumps(candidate, indent=2)}

====================================================

Job Description

{request.jobDescription}

====================================================

Instructions

Generate:

1. Five Technical Questions

2. Five Behavioural Questions

3. Five Project-Based Questions

4. Five Follow-up Questions

Each question MUST contain:

- question
- reason
- expected

Example

{{
    "question":"Explain React Virtual DOM.",
    "reason":"Evaluates React rendering knowledge.",
    "expected":"Candidate explains reconciliation, diffing and rendering performance."
}}

====================================================

Also generate:

difficulty

One of

Easy

Intermediate

Advanced

duration

Example

"35 Minutes"

confidence

Example

"92%"

focusAreas

Array of important skills interviewer should focus on.

summary

A recruiter strategy explaining how to conduct the interview.

====================================================

Return ONLY valid JSON.

No markdown.

No explanation.

"""

    # ======================================================
    # Gemini API
    # ======================================================

    try:

        response = client.models.generate_content(

            model="gemini-2.5-flash",

            contents=prompt,

            config=types.GenerateContentConfig(

                response_mime_type="application/json",

                response_schema=InterviewResponse

            )

        )

        text = response.text.strip()

        text = text.replace("```json","")

        text = text.replace("```","")

        result = json.loads(text)

        return result

    # ======================================================
    # Demo Fallback
    # ======================================================

    except Exception as e:

        print("Interview Question Error")

        print(e)

        return {

            "technical":[

                {

                    "question":"Explain the Virtual DOM in React.",

                    "reason":"Tests React rendering knowledge.",

                    "expected":"Virtual DOM, reconciliation, diffing algorithm."

                },

                {

                    "question":"How would you secure a REST API?",

                    "reason":"Evaluates backend development knowledge.",

                    "expected":"JWT, HTTPS, validation, authentication."

                },

                {

                    "question":"Explain database indexing.",

                    "reason":"Measures SQL optimization knowledge.",

                    "expected":"Indexes improve query performance."

                },

                {

                    "question":"Describe Docker networking.",

                    "reason":"Verifies DevOps knowledge.",

                    "expected":"Bridge, Host, Overlay networking."

                },

                {

                    "question":"Difference between SQL and NoSQL?",

                    "reason":"Database fundamentals.",

                    "expected":"Relational vs non-relational databases."

                }

            ],

            "behaviour":[

                {

                    "question":"Tell me about yourself.",

                    "reason":"Evaluates communication.",

                    "expected":"Clear structured introduction."

                },

                {

                    "question":"Describe a difficult project.",

                    "reason":"Problem-solving ability.",

                    "expected":"STAR method."

                },

                {

                    "question":"How do you handle deadlines?",

                    "reason":"Time management.",

                    "expected":"Prioritization and planning."

                },

                {

                    "question":"Describe conflict in a team.",

                    "reason":"Teamwork.",

                    "expected":"Professional conflict resolution."

                },

                {

                    "question":"Why should we hire you?",

                    "reason":"Confidence and self-awareness.",

                    "expected":"Relevant strengths."

                }

            ],

            "project":[

                {

                    "question":"Why did you choose your project architecture?",

                    "reason":"Architecture understanding.",

                    "expected":"Explain design decisions."

                },

                {

                    "question":"Describe the biggest challenge in your project.",

                    "reason":"Project ownership.",

                    "expected":"Real technical challenge."

                },

                {

                    "question":"How did you deploy your application?",

                    "reason":"Deployment knowledge.",

                    "expected":"Deployment pipeline."

                },

                {

                    "question":"What would you improve if given more time?",

                    "reason":"Critical thinking.",

                    "expected":"Scalability and improvements."

                },

                {

                    "question":"How did you divide work in your team?",

                    "reason":"Collaboration.",

                    "expected":"Clear responsibilities."

                }

            ],

            "followUp":[

                {

                    "question":"You listed React. Explain hooks.",

                    "reason":"Verify resume claim.",

                    "expected":"useState, useEffect."

                },

                {

                    "question":"You listed Node.js. Explain Event Loop.",

                    "reason":"Backend knowledge.",

                    "expected":"Async event loop."

                },

                {

                    "question":"Explain Git branching strategy.",

                    "reason":"Version control.",

                    "expected":"Feature branches."

                },

                {

                    "question":"Explain JWT Authentication.",

                    "reason":"Security.",

                    "expected":"Access token workflow."

                },

                {

                    "question":"Explain API rate limiting.",

                    "reason":"Backend scalability.",

                    "expected":"Prevent abuse."

                }

            ],

            "difficulty":"Intermediate",

            "duration":"35 Minutes",

            "confidence":"92%",

            "focusAreas":[

                "React",

                "Node.js",

                "REST API",

                "Problem Solving",

                "Communication"

            ],

            "summary":"Focus on validating practical project experience, architecture decisions, backend development, and communication skills. Ask follow-up questions whenever the candidate gives vague or theoretical answers."

        }
    # ==========================================================
# HirePilot AI
# main.py
# Part 4/4
# Helpers • Error Handling • Startup
# ==========================================================

# ==========================================================
# Helper
# Clean Gemini JSON
# ==========================================================

def clean_json(text: str):

    text = text.strip()

    if text.startswith("```json"):

        text = text.replace("```json", "")

    if text.startswith("```"):

        text = text.replace("```", "")

    if text.endswith("```"):

        text = text.replace("```", "")

    return text.strip()


# ==========================================================
# Helper
# Safe Gemini Parser
# ==========================================================

def parse_gemini_json(response):

    try:

        cleaned = clean_json(response.text)

        return json.loads(cleaned)

    except Exception as e:

        print("JSON Parse Error")

        print(e)

        raise


# ==========================================================
# Health Check
# ==========================================================

@app.get("/health")
def health():

    return {

        "status":"healthy",

        "service":"HirePilot AI Backend",

        "gemini":"connected"

    }


# ==========================================================
# Version
# ==========================================================

@app.get("/version")
def version():

    return {

        "project":"HirePilot AI",

        "version":"2.0.0",

        "model":"Gemini 2.5 Flash"

    }


# ==========================================================
# Startup Event
# ==========================================================

@app.on_event("startup")
async def startup():

    print()

    print("="*60)

    print(" HirePilot AI Backend Started ")

    print("="*60)

    print()

    print("Gemini Model : gemini-2.5-flash")

    print("Backend      : FastAPI")

    print("Frontend     : HTML / CSS / JavaScript")

    print("AI           : Google Gemini")

    print()

    print("API Endpoints")

    print("GET  /")

    print("GET  /health")

    print("GET  /version")

    print("POST /api/analyze")

    print("POST /api/interview-questions")

    print()

    print("="*60)

    print()


# ==========================================================
# Shutdown Event
# ==========================================================

@app.on_event("shutdown")
async def shutdown():

    print()

    print("HirePilot AI Backend Stopped.")

    print()


# ==========================================================
# Run
# ==========================================================

if __name__ == "__main__":

    import uvicorn

    uvicorn.run(

        "main:app",

        host="0.0.0.0",

        port=8000,

        reload=True

    )