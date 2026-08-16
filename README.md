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
