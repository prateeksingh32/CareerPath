# Career Discovery & Job Simulation Platform (CareerPath)

> **“Try the career before you choose it.”**

An interactive, responsive EdTech web platform designed for students to explore careers, experience realistic job tasks through workplace simulations, evaluate diagnostic skill gaps, and follow personalized learning roadmaps.

---

## 1. Core Workflow

```mermaid
flowchart LR
    A["01 · Discover"] --> B["02 · Simulate"]
    B --> C["03 · Assess"]
    C --> D["04 · Grow"]
```

1. **Discover:** Multi-step interest and skill assessment matching students to high-impact career pathways.
2. **Simulate:** Hands-on job simulations featuring authentic workplace scenarios, datasets, design friction audits, and code inspection.
3. **Assess:** Deterministic scoring and interactive Recharts Radar & Bar charts comparing demonstrated skills against industry benchmarks.
4. **Grow:** Personalized learning roadmap with interactive checkoffs, estimated effort, and vetted free open educational resources.

---

## 2. Technology Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router v6, Lucide React, Recharts, Framer Motion
- **Backend:** Node.js, Express.js, REST APIs, JSON Web Tokens (JWT), bcryptjs password hashing, Mongoose ODM
- **Database:** MongoDB Atlas / Local MongoDB (with resilient zero-config in-memory fallback for instant out-of-the-box local testing)
- **AI/ML Service:** Python 3.11, FastAPI, Uvicorn, Scikit-Learn TF-IDF vectorization & Cosine Similarity matching
- **Taxonomies & Data:** European Commission ESCO v1.1 standards and U.S. Department of Labor O*NET database definitions

---

## 3. Project Structure

```text
MINORag/
├── client/                     # React + Vite Frontend
│   ├── src/
│   │   ├── components/         # Navbar, Footer, ProtectedRoute, UIElements
│   │   ├── context/            # AuthContext (JWT session management)
│   │   ├── pages/              # Landing, Careers, Detail, Simulations, Engine,
│   │   │                       # Assessment, Results, SkillGap, Roadmap, Dashboard,
│   │   │                       # Login, Register, Profile, About, HowItWorks
│   │   ├── services/           # REST API client (api.js)
│   │   └── App.jsx & main.jsx  # Routes configuration & application root
│   └── vite.config.js          # Vite config with /api proxy to port 5000
│
├── server/                     # Express REST API Backend
│   ├── src/
│   │   ├── config/             # MongoDB connection & fallback mode
│   │   ├── controllers/        # Auth, Career, Assessment, Simulation, Roadmap, Dashboard
│   │   ├── data/               # Default careers, simulations & roadmaps dataset
│   │   ├── middleware/         # JWT verification & centralized error handler
│   │   ├── models/             # Mongoose models & memory store adapter
│   │   ├── routes/             # RESTful API route definitions
│   │   ├── seeds/              # MongoDB seeding script
│   │   └── services/           # Recommendation engine, evaluation logic, skill gap analysis
│   └── .env.example
│
├── ai-service/                 # Python FastAPI Microservice
│   ├── app/
│   │   ├── main.py             # FastAPI app with CORS & /recommend-careers endpoint
│   │   └── recommender.py      # Scikit-learn TF-IDF & Cosine Similarity model
│   └── requirements.txt
│
├── .env.example                # Root environment template
└── package.json                # Convenience runner scripts
```

---

## 4. Implemented Features & Pages

### Public Experience
- `/` — **Landing Page**: Value proposition hero with live interactive simulation preview, 6 featured career cards, workflow steps, Recharts skill gap teaser, roadmap preview, and CTAs.
- `/careers` — **Career Directory**: Search by role/skill, multi-faceted filtering (Industry, Difficulty), sorting (Alphabetical / Difficulty), career comparison matrix, and bookmarking.
- `/careers/:id` — **Career Detail Blueprint**: Overview, workplace responsibilities, skill levels, day-in-the-life tasks, curated open resources, and O*NET/ESCO taxonomy references.
- `/how-it-works` — **Platform Architecture & Ethics**: Step-by-step methodology and data integrity commitment.
- `/about` — **About Minor Project 1**: Project motivation and full-stack technical specifications.
- `/login`, `/register`, `/forgot-password` — **Authentication Suite**: JWT session handling with a 1-click **Instant Demo Student Login** for immediate review.

### Interactive Job Simulation Engine
- `/simulations` — **Simulations Catalog**: Catalog of 5 authentic workplace simulations with difficulty, time estimates, and assessed skills.
- `/simulations/:id` — **Interactive Simulation Workspace**:
  - **Simulation 1 (Data Analyst):** *The Festive Season Sales Mystery (Apex India)*. Inspect regional sales tables across North (Delhi NCR), South (Bengaluru), West (Mumbai), and East (Kolkata) zones in ₹ Crores, analyze logistics hub delivery delays, write SQL queries, and formulate executive recommendations.
  - **Simulation 2 (UI/UX Designer):** *Mobile Checkout & UPI Redesign (FlowKart India)*. Audit a 74% mobile checkout abandonment funnel, eliminate forced 12-character passwords, diagnose 6-digit Indian PIN code validation failures, and implement seamless 1-tap UPI (PhonePe, GPay, Paytm) checkout.
  - **Simulation 3 (Software Developer):** *Diwali Dhamaka Cart Discount Bugfix (CloudBazaar India)*. Fix an off-by-one array loop boundary error, eliminate negative underflow totals (e.g. ₹500 coupon on ₹350 cart), compute precise 18% GST, and design automated unit test suites.
  - **Simulation 4 (Cybersecurity Defender):** *Stopping an OTP Phishing & Bank Scam Attack (SecurePay India)*. Triage customer SMS smishing alerts, identify malicious HTTP `.xyz` phishing domains, implement domain firewall blocks, and draft user-friendly customer security advisories.
  - **Simulation 5 (Digital Marketer):** *Diwali Festive Student Campaign Launch (EduTech India)*. Optimize a ₹50,000 festive marketing budget, pick high-intent placement prep keywords, craft viral Instagram Reels copy, and maximize Return on Ad Spend (ROAS).
  - **Features in Every Simulation:** 4 real-world options per task, "Need a hint? 💡" toggle, "Words to know" jargon chips, deterministic scoring, and printable Achievement Certificate.

### Protected Student Suite
- `/dashboard` — **Student Dashboard**: Personalized greeting, assessment status, recommended careers, saved roles, recent simulation attempts, Recharts skill progress chart, and active roadmap tracking.
- `/assessment` — **Multi-Step Assessment Wizard**: Diagnostic wizard collecting academic background, interests, work styles, self-assessed skills, and target industries.
- `/results` — **Assessment Results**: Ranked career compatibility scores (via Scikit-Learn TF-IDF or rule engine), matched skills, and tailored growth priorities.
- `/skill-gap` — **Skill-Gap Radar Analysis**: Interactive Recharts Radar and Bar charts benchmarking demonstrated skills against target career expectations, with deficit gap analysis.
- `/roadmap` — **Personalized Learning Roadmap**: Milestone checklists, learning objectives, authentic practice activities, effort estimates, and vetted free educational links.
- `/profile` — **Student Profile**: Academic program details, graduation year, and profile settings.

---

## 5. Quick Start Instructions (Local Run)

### Prerequisites
- **Node.js** (v18 or higher) & **npm**
- **Python** (3.10 or higher) with `uv` or `pip` (optional, for AI microservice)

### Step 1: Install Dependencies
From the project root:
```bash
# Install root, client, and server dependencies
npm run install:all
```

### Step 2: Start the Backend Server
In terminal 1:
```bash
cd server
npm run dev
```
> *Note:* The backend automatically detects MongoDB. If local MongoDB is not running, it gracefully activates the in-memory store so all features work immediately with zero configuration!

### Step 3: Start the React Frontend
In terminal 2:
```bash
cd client
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### Step 4 (Optional): Start the AI Microservice
In terminal 3:
```bash
cd ai-service
uv run uvicorn app.main:app --port 8000
```
> *Note:* If the AI microservice is not running, the Express backend automatically uses its deterministic rule engine fallback.

---

## 6. Zero-Setup Evaluation (Testing Guide)

1. Open `http://localhost:5173`.
2. Click **Log In** in the top navbar.
3. Tap **Instant Demo Student Login (1-Click)** to immediately access the pre-configured student profile (`Alex Rivera` or sign in as `rahul.verma@example.edu` / `Student@123`).
4. **Discover:** Navigate to **Take Diagnostic** from the dashboard or navbar to test the 4-step wizard and receive ranked career recommendations powered by our FastAPI Scikit-Learn TF-IDF model.
5. **Explore:** Visit **Explore Careers**, search for `"SQL"` or `"Figma"`, toggle filters, view starting salaries in ₹ LPA, and add roles to the comparison matrix.
6. **Simulate:** Open **Simulations** and launch any of the 5 full simulations (e.g. *Apex India Festive Sales Mystery*, *CloudBazaar Diwali Discount Bugfix*, or *SecurePay OTP Phishing Defense*). Complete the 4 workplace tasks, toggle hints if needed, and receive instant task-by-task feedback and a printable certificate.
7. **Skill Gap:** Click **View Skill-Gap Radar** to view the interactive Recharts Radar and Bar charts reflecting your simulation performance.
8. **Grow:** Navigate to **Learning Roadmap**, toggle completed milestone checkboxes, and observe the live progress bar updates on the student dashboard.

---

## 7. MongoDB Seeding (Optional)

If running MongoDB Atlas or local MongoDB:
1. Configure `MONGODB_URI` in `server/.env`.
2. Run the seed script:
```bash
npm run seed
```
This populates 8 career profiles, complete simulation task trees, and structured learning roadmaps.

---

## 8. Deployment Guidelines

- **Frontend (Vercel):** Connect repository, set Root Directory to `client/`, build command `npm run build`, output directory `dist/`. Set environment variable `VITE_API_BASE_URL` to your production backend URL.
- **Backend (Render / Railway):** Set Root Directory to `server/`, build command `npm install`, start command `npm start`. Configure environment variables: `PORT=5000`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`.
- **Database (MongoDB Atlas):** Create a free M0 cluster, whitelist deployment IP addresses, and provide the connection string in `MONGODB_URI`.
