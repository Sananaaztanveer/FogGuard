import pytest

from app.services.risk_engine import calculate_connection_risk


def test_low_risk_connection():
    result = calculate_connection_risk(
        scheduled_arrival=100,
        connecting_departure=150,
        reported_delay=0,
        fog_level="clear",
        minimum_transfer=10
    )

    assert result["risk_level"] == "LOW"


def test_medium_risk_connection():
    result = calculate_connection_risk(
        scheduled_arrival=100,
        connecting_departure=125,
        reported_delay=0,
        fog_level="clear",
        minimum_transfer=10
    )

    assert result["risk_level"] == "MEDIUM"


def test_high_risk_connection():
    result = calculate_connection_risk(
        scheduled_arrival=100,
        connecting_departure=112,
        reported_delay=0,
        fog_level="clear",
        minimum_transfer=10
    )

    assert result["risk_level"] == "HIGH"


def test_likely_missed_connection():
    result = calculate_connection_risk(
        scheduled_arrival=100,
        connecting_departure=105,
        reported_delay=0,
        fog_level="clear",
        minimum_transfer=10
    )

    assert result["risk_level"] == "LIKELY MISSED"


def test_invalid_fog_level():
    with pytest.raises(ValueError):
        calculate_connection_risk(
            scheduled_arrival=100,
            connecting_departure=150,
            reported_delay=0,
            fog_level="heavy"
        )


def test_negative_delay():
    with pytest.raises(ValueError):
        calculate_connection_risk(
            scheduled_arrival=100,
            connecting_departure=150,
            reported_delay=-5,
            fog_level="clear"
        )