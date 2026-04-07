import sqlite3

conn = sqlite3.connect("reports.db")
cursor = conn.cursor()

bins = [
    ("Organic Waste Bin", 13.0435, 80.0767),
    ("Plastic Recycling Bin", 13.0442, 80.0775),
    ("E-Waste Collection Bin", 13.0451, 80.0782),
    ("General Waste Bin", 13.0421, 80.0754)
]

cursor.executemany(
"""
INSERT INTO bins (name, latitude, longitude)
VALUES (?, ?, ?)
""", bins
)

conn.commit()
conn.close()

print("Bins inserted successfully!")