"""Jocket AI/ML Service — Stub endpoints for anomaly detection, fatigue prediction, and insight generation."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import random

app = FastAPI(title="Jocket AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class MetricDataPoint(BaseModel):
    metric_name: str
    values: list[float]
    timestamps: list[str]


class AnomalyResult(BaseModel):
    metric_name: str
    is_anomaly: bool
    z_score: float
    severity: str
    description: str
    confidence: float


class FatigueResult(BaseModel):
    ad_id: str
    is_fatigued: bool
    days_to_fatigue: int
    frequency: float
    ctr_decay_rate: float
    fatigue_score: float
    confidence: float


class InsightResult(BaseModel):
    id: str
    severity: str
    headline: str
    cause: str
    confidence_score: float
    dollar_impact: float
    recommended_action: str


@app.get("/health")
def health():
    return {"status": "ok", "service": "ai-ml", "timestamp": datetime.utcnow().isoformat()}


@app.post("/analyze/anomalies", response_model=list[AnomalyResult])
def detect_anomalies(data: list[MetricDataPoint]):
    """Stub: Detect anomalies in metric time-series data using Z-score analysis."""
    results = []
    for dp in data:
        if len(dp.values) < 3:
            continue
        mean = sum(dp.values) / len(dp.values)
        std = max((sum((v - mean) ** 2 for v in dp.values) / len(dp.values)) ** 0.5, 0.001)
        latest = dp.values[-1]
        z = (latest - mean) / std

        is_anomaly = abs(z) > 2.0
        severity = "RED" if abs(z) > 3.0 else "AMBER" if abs(z) > 2.0 else "GREEN"

        results.append(AnomalyResult(
            metric_name=dp.metric_name,
            is_anomaly=is_anomaly,
            z_score=round(z, 2),
            severity=severity,
            description=f"{dp.metric_name} deviated {abs(z):.1f} sigma from the 7-day mean.",
            confidence=round(min(95, 50 + abs(z) * 15), 1),
        ))
    return results


@app.post("/analyze/fatigue", response_model=list[FatigueResult])
def predict_fatigue(ad_ids: list[str]):
    """Stub: Predict creative fatigue for given ad IDs."""
    return [
        FatigueResult(
            ad_id=ad_id,
            is_fatigued=random.random() > 0.6,
            days_to_fatigue=random.randint(1, 5),
            frequency=round(random.uniform(2.0, 6.0), 1),
            ctr_decay_rate=round(random.uniform(-8.0, -2.0), 1),
            fatigue_score=round(random.uniform(50, 95), 0),
            confidence=round(random.uniform(60, 90), 0),
        )
        for ad_id in ad_ids
    ]


@app.post("/generate/insight", response_model=InsightResult)
def generate_insight(campaign_id: str = "default"):
    """Stub: Generate an AI insight for a given campaign."""
    return InsightResult(
        id=f"INS-{datetime.now().strftime('%Y%m%d')}-{random.randint(1000, 9999)}",
        severity=random.choice(["RED", "AMBER", "BLUE"]),
        headline="Creative fatigue detected on top ad set.",
        cause="Frequency reached 4.8x with CTR declining -6.2% per day.",
        confidence_score=round(random.uniform(65, 95), 0),
        dollar_impact=round(random.uniform(100, 500), 0),
        recommended_action="Deploy pre-generated replacement creatives.",
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
