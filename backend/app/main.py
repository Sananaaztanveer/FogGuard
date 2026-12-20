import json
import uuid
from pathlib import Path
from datetime import datetime, timezone

import boto3

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from backend.app.services.risk_engine import calculate_connection_risk
from backend.app.services.alternative_service import get_alternative_advice

# LocalStack DynamoDB connection
dynamodb = boto3.resource(
    "dynamodb",
    endpoint_url="http://localhost:4566",
    region_name="us-east-1",
    aws_access_key_id="test",
    aws_secret_access_key="test"
)

risk_table = dynamodb.Table("FogGuardRiskAssessments")
app = FastAPI(
    title="FogGuard API",
    description="Smart Train Connection Assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5501",
        "http://localhost:5501"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RiskRequest(BaseModel):
    scheduled_arrival: int = Field(ge=0)
    connecting_departure: int = Field(ge=0)
    reported_delay: int = Field(ge=0)
    fog_level: str
    minimum_transfer: int = Field(default=10, ge=0)


@app.get("/")
def home():
    return {
        "message": "Welcome to FogGuard!",
        "status": "Running successfully"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "project": "FogGuard"
    }


@app.get("/api/trains")
def get_trains():
    data_file = Path(__file__).parent / "data" / "sample_trains.json"

    try:
        with open(data_file, "r", encoding="utf-8") as file:
            return json.load(file)

    except FileNotFoundError:
        raise HTTPException(
            status_code=500,
            detail="Train data file not found"
        )

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="Invalid train data format"
        )


@app.post("/api/risk/assess")
def assess_risk(request: RiskRequest):
    try:
        result = calculate_connection_risk(
            scheduled_arrival=request.scheduled_arrival,
            connecting_departure=request.connecting_departure,
            reported_delay=request.reported_delay,
            fog_level=request.fog_level,
            minimum_transfer=request.minimum_transfer
        )

        alternative_advice = get_alternative_advice(
            result["risk_level"]
        )

        result["alternative_advice"] = alternative_advice
        # Save risk assessment in DynamoDB
        risk_table.put_item(
            Item={
                "assessment_id": str(uuid.uuid4()),
                "created_at": datetime.now(timezone.utc).isoformat(),
                "scheduled_arrival": request.scheduled_arrival,
                "connecting_departure": request.connecting_departure,
                "reported_delay": request.reported_delay,
                "fog_level": request.fog_level,
                "result_json": json.dumps(result)
            }
        )
        return result

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

@app.get("/api/risk/history")
def get_risk_history():
    response = risk_table.scan()

    assessments = response.get("Items", [])

    assessments.sort(
        key=lambda item: item.get("created_at", ""),
        reverse=True
    )

    for assessment in assessments:
        assessment["result"] = json.loads(
            assessment.pop("result_json")
        )

    return {
        "total_assessments": len(assessments),
        "assessments": assessments
    }