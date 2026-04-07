import sqlite3

conn = sqlite3.connect("database/reports.db")
cursor = conn.cursor()

cursor.execute("SELECT * FROM dump_reports")

rows = cursor.fetchall()

print("\n========== DUMP REPORT DATABASE ==========\n")

for row in rows:
    print("ID:", row[0])
    print("Image:", row[1])
    print("Latitude:", row[2])
    print("Longitude:", row[3])
    print("Timestamp:", row[4])
    print("Status:", row[5])
    print("----------------------------------")

conn.close()