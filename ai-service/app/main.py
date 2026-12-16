from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Any
from app.recommender import recommender

app = FastAPI(title="CareerPath AI Recommender Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AssessmentPayload(BaseModel):
    academicBackground: Optional[str] = None
    interests: Optional[List[str]] = []
    workStyle: Optional[List[str]] = []
    currentSkills: Optional[List[Any]] = []
    targetIndustries: Optional[List[str]] = []
    learningGoals: Optional[List[str]] = []

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "FastAPI Career Recommender Microservice",
        "model": "Scikit-Learn TF-IDF Cosine Similarity",
    }

@app.post("/recommend-careers")
def recommend_careers(payload: AssessmentPayload):
    data = payload.dict()
    recommendations = recommender.predict(data)
    return {
        "success": True,
        "engine": "Scikit-Learn TF-IDF Cosine Similarity Model",
        "recommendations": recommendations,
    }
