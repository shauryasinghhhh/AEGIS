from fastapi import FastAPI

app = FastAPI(
    title="AEGIS",
    description="Autonomous Explainable Graph Intelligence System for Cyber Defense",
    version="0.1.0",
)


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
        "status": "healthy"
    }