FOG_FACTORS = {
    "clear": 0.00,
    "light": 0.10,
    "moderate": 0.25,
    "dense": 0.40
}


CONNECTION_ADVICE = {
    "LOW": (
        "Your connection appears manageable. "
        "Keep checking train updates."
    ),
    "MEDIUM": (
        "Your connection has limited spare time. "
        "Monitor your incoming train closely."
    ),
    "HIGH": (
        "Your connection is at high risk. "
        "Check train updates and speak with railway staff."
    ),
    "LIKELY MISSED": (
        "You may miss your connecting train. "
        "Contact railway staff to check alternative arrangements."
    )
}


def calculate_connection_risk(
    scheduled_arrival: int,
    connecting_departure: int,
    reported_delay: int,
    fog_level: str,
    minimum_transfer: int = 10
):
    fog_level = fog_level.lower()

    if fog_level not in FOG_FACTORS:
        raise ValueError("Invalid fog level")

    if scheduled_arrival < 0 or connecting_departure < 0:
        raise ValueError("Times must be non-negative")

    if reported_delay < 0 or minimum_transfer < 0:
        raise ValueError("Delay and transfer time cannot be negative")

    scheduled_gap = connecting_departure - scheduled_arrival

    expected_arrival = scheduled_arrival + reported_delay

    fog_padding = reported_delay * FOG_FACTORS[fog_level]

    effective_arrival = expected_arrival + fog_padding

    buffer = connecting_departure - effective_arrival - minimum_transfer

    if buffer >= 20:
        risk_level = "LOW"
    elif buffer >= 5:
        risk_level = "MEDIUM"
    elif buffer >= 0:
        risk_level = "HIGH"
    else:
        risk_level = "LIKELY MISSED"

    return {
        "scheduled_gap_minutes": scheduled_gap,
        "expected_arrival_minutes": round(expected_arrival, 2),
        "fog_padding_minutes": round(fog_padding, 2),
        "effective_arrival_minutes": round(effective_arrival, 2),
        "remaining_buffer_minutes": round(buffer, 2),
        "risk_level": risk_level,
        "connection_advice": CONNECTION_ADVICE[risk_level],
        "fog_level": fog_level.upper(),
        "data_source": "USER_ENTERED_AND_ESTIMATED",
        "disclaimer": (
            "This is an estimate based on entered information, "
            "not official railway information."
        )
    }