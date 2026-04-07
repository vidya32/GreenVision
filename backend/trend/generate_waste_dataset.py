import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# Zones within ~15–20 km radius (sample coordinates around Chennai)
zones = {
    "Zone1": (13.0827, 80.2707),
    "Zone2": (13.0650, 80.2500),
    "Zone3": (13.0950, 80.2900),
    "Zone4": (13.1100, 80.2600),
    "Zone5": (13.0400, 80.3000),
    "Zone6": (13.0750, 80.2300),
    "Zone7": (13.0600, 80.3100),
    "Zone8": (13.1200, 80.2800),
    "Zone9": (13.0500, 80.2400),
    "Zone10": (13.0850, 80.3200),
    "Zone11": (13.0300, 80.2600),
    "Zone12": (13.1150, 80.2400),
    "Zone13": (13.0900, 80.2100),
    "Zone14": (13.0450, 80.2800),
    "Zone15": (13.0700, 80.3000),
    "Zone16": (13.1000, 80.3100),
    "Zone17": (13.0600, 80.2200),
    "Zone18": (13.0350, 80.2500),
    "Zone19": (13.1200, 80.3000),
    "Zone20": (13.0800, 80.2400)
}

waste_types = ["organic", "plastic", "paper", "hazardous", "ewaste"]

start_date = datetime(2025,1,1)
days = 365

data = []

for i in range(days):
    current_date = start_date + timedelta(days=i)

    for zone, coords in zones.items():
        lat, lon = coords

        for waste in waste_types:

            # Base quantity depending on waste type
            base = {
                "organic": 20,
                "plastic": 10,
                "paper": 8,
                "hazardous": 3,
                "ewaste": 2
            }[waste]

            # Weekend increase
            if current_date.weekday() >= 5:
                base *= 1.2

            quantity = max(1, int(np.random.normal(base, 3)))

            data.append([
                current_date.strftime("%Y-%m-%d"),
                zone,
                lat,
                lon,
                waste,
                quantity
            ])

df = pd.DataFrame(data, columns=[
    "date",
    "zone",
    "latitude",
    "longitude",
    "waste_type",
    "quantity"
])

df.to_csv("waste_dataset.csv", index=False)

print("Dataset generated successfully")
print("Rows:", len(df))