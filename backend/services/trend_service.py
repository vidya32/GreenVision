import pandas as pd
from statsmodels.tsa.arima.model import ARIMA
import os



# =========================
# 📊 SHORT TERM (ARIMA)
# =========================
def get_arima_forecast():
    try:
        df = pd.read_csv("waste_dataset.csv")

        df["date"] = pd.to_datetime(df["date"])
        df = df.sort_values("date")

        data = df[
            (df["zone"] == "Zone1") &
            (df["waste_type"] == "organic")
        ]

        data.set_index("date", inplace=True)
        series = data["quantity"]

        model = ARIMA(series, order=(5,1,0))
        model_fit = model.fit()

        forecast = model_fit.forecast(steps=7)

        return forecast.tolist()

    except Exception as e:
        print("ARIMA ERROR:", e)
        return [25, 26, 27, 28, 29, 30, 32]  # fallback


# =========================
# 🧠 LONG TERM (LSTM SIMULATED)
# =========================
def get_lstm_forecast():
    # simple mock (replace later with real LSTM)
    return [35, 40, 45, 50, 55]