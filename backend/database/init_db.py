import sqlite3

conn = sqlite3.connect("reports.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS dump_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_path TEXT,
    latitude REAL,
    longitude REAL,
    timestamp TEXT,
    status TEXT
)
""")

cursor.execute("""
CREATE TABLE IF NOT EXISTS bins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    latitude REAL,
    longitude REAL
)
""")

conn.commit()
conn.close()


print("Database and table created successfully!")