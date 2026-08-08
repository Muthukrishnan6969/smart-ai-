from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routes import nlp_routes, intent_routes

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="FastAPI Microservice for Natural Language Intent Parsing & ML Purchase Intent Classifier"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(nlp_routes.router, prefix="/api")
app.include_router(intent_routes.router, prefix="/api")

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "smartreco-ai-service",
        "engine": "fastapi-scikit-learn",
        "version": settings.VERSION
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, reload=True)
