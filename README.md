# SmartReco 🚀
### AI-Powered Personalized Product Recommendation System

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green.svg)](https://nodejs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-teal.svg)](https://fastapi.tiangolo.com/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-ML-orange.svg)](https://scikit-learn.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen.svg)](https://www.mongodb.com/)

SmartReco is a production-grade full-stack e-commerce recommendation platform that replaces rigid dropdown filters with **conversational, intent-driven natural language search** and **explainable ML recommendations**.

---

## 🌟 Key Capabilities

1. **Conversational Intent Extraction**:
   - Converts natural phrases like *"lightweight laptop with 16GB RAM for video editing under $1500"* into structured queries (Budget, Purpose, Specs, Brands).
2. **Explainable AI Matching**:
   - Every product recommendation provides a transparent match score (e.g. `96% Match`) with concrete reasoning (e.g., *"Equipped with 16GB RAM"*, *"$1399 fits your $1500 budget"*).
3. **First-Party Telemetry & Category Affinity**:
   - Captures user interactions (`SEARCH`, `PRODUCT_VIEW`, `TIME_SPENT`, `WISHLIST_ADD`, `CART_ADD`, `PURCHASE`) to dynamically calculate affinity weights per category.
4. **Machine Learning Purchase Intent**:
   - Uses a scikit-learn classifier pipeline to predict real-time purchase intent probability (`LOW`, `MEDIUM`, `HIGH`) based on session engagement telemetry.
5. **Executive Admin Intelligence Suite**:
   - Complete admin portal with Recharts: KPI Overview, User Management, Search Analytics, Category Affinity Breakdown, Purchase Intent Cohorts, and AI Actionable Insights.

---

## 🏗️ Architecture

```mermaid
graph TD
    Client["Frontend (React 18 + TypeScript + Vite + Tailwind)"] -->|REST API & JWT| Backend["API Gateway (Node.js + Express + TypeScript)"]
    Backend -->|Mongoose ODM| DB[("MongoDB (Atlas / Local)")]
    Backend -->|Internal REST| AI["AI Microservice (FastAPI + scikit-learn + pandas)"]
    AI -->|NLP Intent Extraction| NLP["Rule & Regex Vector Parser"]
    AI -->|Purchase Intent ML| ML["Scikit-Learn Classifier"]
```

---

## 💻 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS v4, React Router v7, Axios, Lucide Icons, Recharts
- **Backend**: Node.js, Express.js, TypeScript, Mongoose ODM, JWT, bcryptjs
- **AI/ML Service**: Python 3.11, FastAPI, Uvicorn, scikit-learn, pandas, numpy, Pydantic
- **Database**: MongoDB / MongoDB Atlas
- **Containerization & Deployment**: Docker, Docker Compose, Render

---

## ⚡ Quick Start

### Option 1: Docker Compose (1-Click Startup)

```bash
docker-compose up --build
```
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`
- **AI Service**: `http://localhost:8000`

---

### Option 2: Local Development

#### 1. Start AI Service (FastAPI)
```bash
cd ai-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --port 8000 --reload
```

#### 2. Start Backend (Node.js + TypeScript)
```bash
cd backend
npm install
npm run dev
```

#### 3. Start Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@smartreco.ai` | `password123` |
| **Demo User** | `demo@smartreco.ai` | `password123` |

---

## 📖 REST API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Authenticate & receive JWT
- `GET /api/auth/profile` - Current user profile
- `PUT /api/auth/preferences` - Update user category preferences

### Products (`/api/products`)
- `GET /api/products` - Catalog querying, filtering, and pagination
- `GET /api/products/categories` - Categories with product counts
- `GET /api/products/:id` - Product details by ID
- `GET /api/products/:id/similar` - Algorithmic similar products

### Natural Language Search (`/api/search`)
- `POST /api/search/ai` - NLP intent parsing and explainable product ranking
- `GET /api/search/suggestions` - Auto-complete suggestions

### Telemetry & Intent (`/api/activity`)
- `POST /api/activity/log` - Log interaction event
- `GET /api/activity/user-activities` - Recent user telemetry events
- `GET /api/activity/user-profile` - Category affinities & ML purchase intent
- `POST /api/activity/clear` - Reset activity session

### Recommendations (`/api/recommendations`)
- `GET /api/recommendations/personalized` - User-tailored hybrid recommendations
- `GET /api/recommendations/category/:category` - Category recommendations
- `GET /api/recommendations/because-you-viewed/:productId` - Contextual recommendations

### Admin Portal (`/api/admin`)
- `GET /api/admin/overview` - KPI metrics & revenue charts
- `GET /api/admin/users` - User intelligence cohort table
- `GET /api/admin/search-analytics` - Search volume and intent parsing stats
- `GET /api/admin/user-interests` - Category affinity distribution
- `GET /api/admin/purchase-intent` - Intent score distribution
- `GET /api/admin/ai-insights` - Actionable system insights
