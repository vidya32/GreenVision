import pandas as pd
import numpy as np
from sklearn.preprocessing import MinMaxScaler

# Load dataset
df = pd.read_csv("waste_dataset.csv")

# Convert date
df["date"] = pd.to_datetime(df["date"])

# Choose one zone and waste type for training
zone = "Zone1"
waste_type = "organic"

data = df[(df["zone"] == zone) & (df["waste_type"] == waste_type)]

data = data.sort_values("date")

values = data["quantity"].values.reshape(-1,1)

# Normalize data (important for neural networks)
scaler = MinMaxScaler()
scaled_data = scaler.fit_transform(values)

# Create sequences
sequence_length = 10

X = []
y = []

for i in range(len(scaled_data) - sequence_length):
    X.append(scaled_data[i:i+sequence_length])
    y.append(scaled_data[i+sequence_length])

X = np.array(X)
y = np.array(y)

print("Sequences created")
print("X shape:", X.shape)
print("y shape:", y.shape)

# Save processed data
np.save("X_lstm.npy", X)
np.save("y_lstm.npy", y)

print("LSTM training data saved")