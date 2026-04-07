from flask import Blueprint, request, jsonify
import os
import sqlite3
from datetime import datetime
from services.cnn_service import predict_waste

dump_bp = Blueprint("dump_bp", __name__)

UPLOAD_FOLDER = "uploads/dump_reports"
DB_PATH = "database/reports.db"

# ✅ Ensure folders exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs("database", exist_ok=True)


# =========================
# 🗄️ INIT DATABASE
# =========================
def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS dump_reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            username TEXT,
            image_path TEXT,
            latitude TEXT,
            longitude TEXT,
            description TEXT,
            waste_type TEXT,
            confidence REAL,
            severity TEXT,
            timestamp TEXT,
            status TEXT
        )
    """)

    conn.commit()
    conn.close()


init_db()


# =========================
# 📋 GET REPORTS
# =========================
@dump_bp.route("/get-reports", methods=["GET"])
def get_reports():
    user_id = request.args.get("user_id")

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    if user_id:
        cursor.execute(
            "SELECT * FROM dump_reports WHERE user_id=? ORDER BY id DESC",
            (user_id,)
        )
    else:
        cursor.execute("SELECT * FROM dump_reports ORDER BY id DESC")

    rows = cursor.fetchall()
    conn.close()

    reports = []

    for row in rows:
        reports.append({
            "id": row[0],
            "user_id": row[1],
            "username": row[2],
            "image": row[3],
            "latitude": row[4],
            "longitude": row[5],
            "description": row[6],
            "waste_type": row[7],
            "confidence": row[8],
            "severity": row[9],
            "timestamp": row[10],
            "status": row[11]
        })

    return jsonify(reports)


# =========================
# 🚨 SUBMIT REPORT
# =========================
@dump_bp.route("/report-dump", methods=["POST"])
def report_dump():
    try:
        print("\n🔥 API HIT /report-dump")

        # 🔍 DEBUG FULL REQUEST
        print("FILES:", request.files)
        print("FORM:", request.form)

        # ✅ IMAGE CHECK
        if "image" not in request.files:
            print("❌ No image found")
            return jsonify({"error": "No image uploaded"}), 400

        image = request.files["image"]

        # ✅ DATA
        latitude = request.form.get("latitude")
        longitude = request.form.get("longitude")
        description = request.form.get("description")
        severity = request.form.get("severity", "medium")

        user_id = request.form.get("user_id")
        username = request.form.get("username")

        # 🔥 SAFE TYPE CONVERSION
        user_id = int(user_id) if user_id else None

        print("📦 Parsed Data:")
        print("User:", user_id, username)
        print("Location:", latitude, longitude)
        print("Description:", description)
        print("Severity:", severity)

        # ✅ VALIDATION
        if not latitude or not longitude:
            print("❌ Missing location")
            return jsonify({"error": "Location missing"}), 400

        # ✅ FILE SAVE
        filename = f"{int(datetime.now().timestamp())}_{image.filename}"
        image_path = os.path.join(UPLOAD_FOLDER, filename)

        image.save(image_path)
        print("✅ Image saved at:", image_path)

        # ✅ AI PREDICTION
        waste_type, confidence = predict_waste(image_path)

        print("🧠 Prediction:", waste_type, confidence)

        # ✅ DB INSERT
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO dump_reports
            (user_id, username, image_path, latitude, longitude, description,
             waste_type, confidence, severity, timestamp, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            user_id,
            username,
            image_path,
            latitude,
            longitude,
            description,
            waste_type,
            confidence,
            severity,
            datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "pending"
        ))

        conn.commit()
        conn.close()

        print("✅ INSERTED INTO DB")

        return jsonify({
            "message": "Dump report submitted successfully",
            "data": {
                "image": image_path,
                "lat": latitude,
                "lon": longitude,
                "description": description
            }
        })

    except Exception as e:
        print("❌ ERROR:", e)
        return jsonify({"error": "Server error"}), 500


# =========================
# 🧪 DEBUG DB
# =========================
@dump_bp.route("/debug-dump-db", methods=["GET"])
def debug_dump_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM dump_reports")
    rows = cursor.fetchall()

    conn.close()

    print("\n📊 DB CONTENT:", rows)

    return jsonify(rows)


# =========================
# 🧹 CLEAR DB
# =========================
@dump_bp.route("/clear-reports", methods=["GET"])
def clear_reports():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("DELETE FROM dump_reports")

    conn.commit()
    conn.close()

    print("🧹 DB CLEARED")

    return {"message": "All reports deleted"}

@dump_bp.route("/admin-analytics", methods=["GET"])
def admin_analytics():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # total reports
    cursor.execute("SELECT COUNT(*) FROM dump_reports")
    total = cursor.fetchone()[0]

    # status
    cursor.execute("SELECT status, COUNT(*) FROM dump_reports GROUP BY status")
    status_data = cursor.fetchall()

    # waste
    cursor.execute("SELECT waste_type, COUNT(*) FROM dump_reports GROUP BY waste_type")
    waste_data = cursor.fetchall()

    # severity
    cursor.execute("SELECT severity, COUNT(*) FROM dump_reports GROUP BY severity")
    severity_data = cursor.fetchall()

    conn.close()

    print("📊 ANALYTICS API HIT")  # debug

    return jsonify({
        "total": total,
        "status": status_data,
        "waste": waste_data,
        "severity": severity_data
    })