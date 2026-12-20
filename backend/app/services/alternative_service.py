def get_alternative_advice(risk_level: str):
    risk_level = risk_level.upper().strip()

    advice = {
        "LOW": {
            "status": "CONNECTION_MANAGEABLE",
            "message": "Your connection appears manageable.",
            "suggestions": [
                "Keep monitoring your incoming train.",
                "Check platform information before arrival.",
                "Keep your connecting train details ready."
            ]
        },

        "MEDIUM": {
            "status": "LIMITED_BUFFER",
            "message": "Your connection has limited spare time.",
            "suggestions": [
                "Monitor train delay updates.",
                "Check the connecting train platform in advance.",
                "Ask railway staff about available alternatives."
            ]
        },

        "HIGH": {
            "status": "HIGH_CONNECTION_RISK",
            "message": "Your connection is at high risk.",
            "suggestions": [
                "Check the latest train running information.",
                "Contact railway staff for assistance.",
                "Ask about the next available connecting service."
            ]
        },

        "LIKELY MISSED": {
            "status": "CONNECTION_AT_RISK",
            "message": "You may miss your connecting train.",
            "suggestions": [
                "Contact railway staff for alternative arrangements.",
                "Check the next available connecting service.",
                "Confirm alternative travel options before making a decision."
            ]
        }
    }

    return advice.get(
        risk_level,
        {
            "status": "UNKNOWN",
            "message": "Unable to determine alternative advice.",
            "suggestions": []
        }
    )