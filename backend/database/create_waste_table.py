import sqlite3

conn = sqlite3.connect("greenvision.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS waste_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    location TEXT,
    latitude REAL,
    longitude REAL,
    waste_type TEXT,
    quantity INTEGER,
    date TEXT
)
""")

conn.commit()
conn.close()

print("Waste data table created successfully")