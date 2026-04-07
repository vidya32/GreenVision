import sqlite3

DB_PATH = "database/reports.db"

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

# ✅ Add role column (safe way)
try:
    cursor.execute("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'")
    print("✅ Role column added")
except Exception as e:
    print("⚠️ Role column may already exist:", e)

# ✅ Insert admin user
try:
    cursor.execute("""
        INSERT INTO users (username, password, role)
        VALUES (?, ?, ?)
    """, ("admin", "admin123", "admin"))
    print("✅ Admin user created")
except Exception as e:
    print("⚠️ Admin may already exist:", e)

conn.commit()

# 🔍 Check users
cursor.execute("SELECT id, username, role FROM users")
rows = cursor.fetchall()

print("\n📊 USERS TABLE:")
for row in rows:
    print(row)

conn.close()