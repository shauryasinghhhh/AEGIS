# AEGIS

### Autonomous Explainable Graph Intelligence System for Cyber Defense

AEGIS is an AI-powered cybersecurity platform designed to detect anomalous security events, identify behavioral outliers, and provide explainable risk assessments through an interactive dashboard.

## Features

- Security event ingestion and management
- Behavioral feature engineering from security logs
- Isolation Forest-based anomaly detection
- HDBSCAN-based behavioral clustering
- Explainable risk scoring
- Multi-level threat classification
- Interactive threat monitoring dashboard
- Attack graph visualization
- Security event simulation
- ML evaluation and threshold calibration
- REST APIs using FastAPI

## Architecture

```text
Security Events
      ↓
PostgreSQL
      ↓
Feature Engineering
      ↓
┌──────────────────┐
│  Isolation Forest│
│  Anomaly Detection│
└────────┬─────────┘
         ↓
    Anomaly Score
         ↓
┌──────────────────┐
│     HDBSCAN      │
│ Behavioral       │
│ Clustering       │
└────────┬─────────┘
         ↓
   Explainable
   Risk Engine
         ↓
      FastAPI
         ↓
   React Dashboard

## Technology Stack

### Backend
- Python
- FastAPI
- PostgreSQL
- SQLAlchemy

### Machine Learning
- Isolation Forest for anomaly detection
- HDBSCAN for behavioral clustering
- Explainable risk scoring

### Frontend
- React
- Interactive threat monitoring dashboard
- Attack graph visualization

### Infrastructure
- Docker
- Docker Compose
- REST API architecture

## Project Structure

- `backend/` – Backend API and ML logic
- `frontend/` – Interactive dashboard
- `datasets/` – Dataset files
- `tests/` – Test cases
- `docs/` – Project documentation
- `docker/` – Docker configuration

## Backend Setup

### Prerequisites
- Python 3.10+
- pip

### Installation

Clone the repository:

```bash
git clone https://github.com/shauryasinghhhh/AEGIS.git
cd AEGIS
python3 -m venv venv
source venv/bin/activate

pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload
git diff --check
