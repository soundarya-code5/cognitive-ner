from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from routes.patients import router as patients_router
from routes.games import router as games_router
from routes.routines import router as routines_router
from routes.alerts import router as alerts_router
from routes.analytics import router as analytics_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Cognitive NER API",
    description="Backend API for the cognitive assistance platform",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(patients_router)
app.include_router(games_router)
app.include_router(routines_router)
app.include_router(alerts_router)
app.include_router(analytics_router)

@app.get("/")
def root():
    return {
        "message": "Cognitive NER API is running",
        "status": "success",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
    }