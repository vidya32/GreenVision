import sqlite3

conn = sqlite3.connect("reports.db")
cursor = conn.cursor()

cursor.execute("SELECT * FROM dump_reports")
cursor.execute("SELECT * FROM bins")

rows = cursor.fetchall()

for row in rows:
    print(row)

conn.close()