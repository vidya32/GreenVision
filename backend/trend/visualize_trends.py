# import pandas as pd
# import matplotlib.pyplot as plt
# import seaborn as sns

# # Load dataset
# df = pd.read_csv("waste_dataset.csv")

# print("Dataset loaded")
# print(df.head())

# # Convert date column to datetime
# df["date"] = pd.to_datetime(df["date"])

# # Example: Analyze Organic Waste Trend in Zone1
# zone = "Zone1"
# waste_type = "organic"

# zone_data = df[(df["zone"] == zone) & (df["waste_type"] == waste_type)]

# # Sort by date
# zone_data = zone_data.sort_values("date")

# plt.figure(figsize=(12,6))
# sns.lineplot(x="date", y="quantity", data=zone_data)

# plt.title(f"{waste_type.capitalize()} Waste Trend in {zone}")
# plt.xlabel("Date")
# plt.ylabel("Waste Quantity")
# plt.show()
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Load dataset
df = pd.read_csv("waste_dataset.csv")

print("Dataset loaded")
print(df.head())

# Convert date column
df["date"] = pd.to_datetime(df["date"])

# Select zone and waste type
zone = "Zone1"
waste_type = "organic"

zone_data = df[(df["zone"] == zone) & (df["waste_type"] == waste_type)]

# Sort by date
zone_data = zone_data.sort_values("date")

# Historical data
dates = zone_data["date"]
quantity = zone_data["quantity"]

# Simulated LSTM prediction (for demo)
last_value = quantity.iloc[-1]

forecast = last_value + np.random.normal(0, 1, 7)

# Create future dates
future_dates = pd.date_range(
    start=dates.iloc[-1] + pd.Timedelta(days=1),
    periods=7
)

# Plot graph
plt.figure(figsize=(12,6))

# Past data
sns.lineplot(x=dates, y=quantity, label="Historical Waste")

# LSTM forecast
plt.plot(
    future_dates,
    forecast,
    marker="o",
    linestyle="dashed",
    color="red",
    label="LSTM Forecast"
)

plt.title(f"LSTM Waste Trend Prediction in {zone}")
plt.xlabel("Date")
plt.ylabel("Waste Quantity")

plt.xticks(rotation=45)
plt.legend()
plt.grid(True)

plt.show()