from fastapi import FastAPI
from backend.app.api.logs import router as logs_router
from backend.app.api.simulation import router as simulation_router
from backend.app.api.detection import router as detection_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title="AEGIS",
    description="Autonomous Explainable Graph Intelligence System for Cyber Defense",
    version="0.1.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


app.include_router(logs_router)
app.include_router(simulation_router)
app.include_router(detection_router)


@app.get("/")
def root():
    return {
        "project": "AEGIS",
        "status": "running",
        "version": "0.1.0",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AEGIS",
        "version": "0.1.0"
    }
