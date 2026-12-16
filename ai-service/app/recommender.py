from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# Comprehensive Career Corpus for ML Semantic Vector Matching
CAREERS_CORPUS = [
    {
        "id": "software-developer",
        "title": "Software Developer",
        "industry": "Technology & Software",
        "difficulty": "Intermediate",
        "simulationId": "sim-software-developer",
        "requiredSkills": ["JavaScript / TypeScript", "Data Structures & Algorithms", "Git & Version Control", "Debugging & Code Review", "REST APIs & Backend Architecture"],
        "document": "software engineering developer programming coding algorithms javascript typescript python react nodejs git bug fixing debugging backend frontend fullstack systems databases web applications cloud logic"
    },
    {
        "id": "data-analyst",
        "title": "Data Analyst",
        "industry": "Business Intelligence & Tech",
        "difficulty": "Beginner to Intermediate",
        "simulationId": "sim-data-analyst",
        "requiredSkills": ["SQL Querying", "Data Analysis & Metrics", "Data Visualization & Storytelling", "Critical Thinking & Root Cause Analysis", "Python for Data Analysis (Pandas)"],
        "document": "data analyst analytics sql querying business intelligence statistics reporting dashboards excel spreadsheets pandas metrics trends storytelling root cause insights visualization numbers"
    },
    {
        "id": "ui-ux-designer",
        "title": "UI/UX Designer",
        "industry": "Design & Product",
        "difficulty": "Beginner to Intermediate",
        "simulationId": "sim-ui-ux-designer",
        "requiredSkills": ["Heuristic Evaluation & Usability", "Wireframing & Prototyping (Figma)", "User Empathy & Research", "Visual Hierarchy & Typography", "Accessibility Standards (WCAG)"],
        "document": "user experience interface design ui ux figma wireframes prototyping usability heuristic evaluation accessibility typography visual design human centered empathy layout product design"
    },
    {
        "id": "cybersecurity-analyst",
        "title": "Cybersecurity Analyst",
        "industry": "Information Security",
        "difficulty": "Intermediate",
        "simulationId": None,
        "requiredSkills": ["Network Protocols & Firewalls", "SIEM Log Triage & Threat Hunting", "Vulnerability Assessment", "Incident Response Procedures", "Linux Command Line"],
        "document": "cybersecurity information security network defense firewall siem threat hunting ethical hacking vulnerability pen testing linux intrusion detection protocols zero trust encryption"
    },
    {
        "id": "digital-marketer",
        "title": "Digital Marketer",
        "industry": "Marketing & Growth",
        "difficulty": "Beginner",
        "simulationId": None,
        "requiredSkills": ["SEO & Keyword Strategy", "Campaign Analytics & Attribution", "Content Marketing & Copywriting", "PPC & Paid Social Advertising", "A/B Testing Methodology"],
        "document": "digital marketing seo search engine optimization google ads social media content campaigns advertising copy a/b testing conversion attribution customer acquisition growth"
    },
    {
        "id": "project-manager",
        "title": "Project Manager",
        "industry": "Operations & Management",
        "difficulty": "Intermediate",
        "simulationId": None,
        "requiredSkills": ["Agile & Scrum Methodologies", "Stakeholder Communication", "Risk Management & Mitigation", "Project Scheduling (Jira/Asana)", "Budget Tracking"],
        "document": "project management agile scrum jira kanban coordination stakeholder communication scheduling milestones roadmaps risk management organization leadership delivery"
    }
]

class CareerRecommender:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))
        corpus_texts = [c["document"] for c in CAREERS_CORPUS]
        self.career_vectors = self.vectorizer.fit_transform(corpus_texts)
        self.careers = CAREERS_CORPUS

    def predict(self, assessment):
        interests = assessment.get("interests", [])
        skills = [s.get("name", "") if isinstance(s, dict) else str(s) for s in assessment.get("currentSkills", [])]
        industries = assessment.get("targetIndustries", [])
        work_style = assessment.get("workStyle", [])
        goals = assessment.get("learningGoals", [])

        # Formulate query document
        user_query = " ".join(interests + skills + industries + work_style + goals).lower()
        if not user_query.strip():
            user_query = "technology analytics design problem solving"

        query_vec = self.vectorizer.transform([user_query])
        similarities = cosine_similarity(query_vec, self.career_vectors)[0]

        recommendations = []
        for idx, score in enumerate(similarities):
            career = self.careers[idx]
            # Rescale cosine score (0.0 - 0.7 typical TF-IDF range) into 45 - 96%
            normalized_pct = int(min(96, max(45, 45 + score * 85)))
            
            user_skills_lower = [s.lower() for s in skills]
            matched_skills = [
                req for req in career["requiredSkills"]
                if any(us in req.lower() or req.lower() in us for us in user_skills_lower)
            ]
            growth_skills = [
                req for req in career["requiredSkills"]
                if req not in matched_skills
            ]

            explanation = (
                f"TF-IDF cosine similarity match ({int(score * 100)}% feature affinity). "
                f"High vector alignment with stated interests in {', '.join(interests[:2]) or 'technology'}. "
            )
            if matched_skills:
                explanation += f"Direct skill matches in {', '.join(matched_skills[:2])}."
            else:
                explanation += "Strong foundational transferability for entry-level learning."

            recommendations.append({
                "careerId": career["id"],
                "title": career["title"],
                "industry": career["industry"],
                "difficulty": career["difficulty"],
                "matchScore": normalized_pct,
                "matchedSkills": matched_skills,
                "growthSkills": growth_skills,
                "explanation": explanation,
                "simulationId": career["simulationId"],
            })

        # Rank descending
        recommendations.sort(key=lambda x: x["matchScore"], reverse=True)
        return recommendations

recommender = CareerRecommender()
