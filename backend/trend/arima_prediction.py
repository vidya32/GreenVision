# import pandas as pd
# from statsmodels.tsa.arima.model import ARIMA
# import matplotlib.pyplot as plt

# # Load dataset
# df = pd.read_csv("waste_dataset.csv")

# # Convert date
# df["date"] = pd.to_datetime(df["date"])

# # Select data
# zone = "Zone1"
# waste_type = "organic"

# data = df[(df["zone"] == zone) & (df["waste_type"] == waste_type)]

# data = data.sort_values("date")

# series = data["quantity"]
# series.index=range(len(series))

# # Train ARIMA model
# model = ARIMA(series, order=(5,1,0))
# model_fit = model.fit()

# # Forecast next 7 days
# forecast = model_fit.forecast(steps=7)

# print("Next 7 days prediction:")
# print(forecast)

# # Plot
# plt.figure(figsize=(10,5))
# plt.plot(series[-30:], label="Past 30 days")
# plt.plot(range(len(series), len(series)+7), forecast, label="Forecast")
# plt.legend()
# plt.title("Waste Trend Prediction (ARIMA)")
# plt.show()
import pandas as pd
from statsmodels.tsa.arima.model import ARIMA
import matplotlib.pyplot as plt

# Load dataset
df = pd.read_csv("waste_dataset.csv")

# Convert date column
df["date"] = pd.to_datetime(df["date"])

# Sort by date
df = df.sort_values("date")

# Filter zone and waste type
zone = "Zone1"
waste_type = "organic"

data = df[(df["zone"] == zone) & (df["waste_type"] == waste_type)]

# Set date as index
data.set_index("date", inplace=True)

series = data["quantity"]

# Train ARIMA model
model = ARIMA(series, order=(5,1,0))
model_fit = model.fit()

# Forecast next 7 days
forecast = model_fit.forecast(steps=7)

# Create future dates
future_dates = pd.date_range(
    start=series.index[-1] + pd.Timedelta(days=1),
    periods=7
)

forecast.index = future_dates

print("Next 7 days prediction:")
print(forecast)

# Plot graph
plt.figure(figsize=(10,5))

# Past data
plt.plot(series[-30:], label="Past 30 Days")

# Forecast data
plt.plot(forecast, marker="o", linestyle="dashed", label="Forecast")

plt.xlabel("Date")
plt.ylabel("Waste Quantity")
plt.title("Waste Trend Prediction (ARIMA)")
plt.legend()
plt.grid(True)

plt.show()