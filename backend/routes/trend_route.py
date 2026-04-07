from flask import Blueprint, jsonify
from services.trend_service import get_arima_forecast, get_lstm_forecast

trend_bp = Blueprint("trend_bp", __name__)

@trend_bp.route("/trend", methods=["GET"])
def trend():
    try:
        short_term = get_arima_forecast()   # 7 days
        long_term = get_lstm_forecast()     # months

        # 🔥 MOCK past data (replace later if needed)
        past = [18, 20, 22, 21, 23, 24, 25]

        current = past[-1]

        growth = round(((short_term[-1] - current) / current) * 100, 2)

        # 🔥 Risk logic
        if growth < 5:
            risk = "Low"
        elif growth < 15:
            risk = "Medium"
        else:
            risk = "High"

        return jsonify({
            "zone": "Zone1",
            "waste_type": "organic",

            "current": current,
            "growth": growth,
            "risk": risk,

            "past": past,
            "short_term": short_term,
            "long_term": long_term,

            "insight": "Waste generation is increasing steadily. Action required."
        })

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": "Trend failed"}), 500