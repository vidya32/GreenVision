from flask import Blueprint, request, jsonify
import sqlite3

auth_bp = Blueprint("auth_bp", __name__)

DB_PATH = "database/reports.db"


# =========================
# 🔐 REGISTER USER
# =========================
@auth_bp.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return jsonify({"error": "Missing fields"}), 400

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        # 🔍 check if user exists
        cursor.execute("SELECT * FROM users WHERE username=?", (username,))
        existing = cursor.fetchone()

        if existing:
            conn.close()
            return jsonify({"error": "User already exists"}), 400

        # 🔥 IMPORTANT: add role = user
        cursor.execute(
            "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
            (username, password, "user")
        )

        conn.commit()
        conn.close()

        return jsonify({"message": "User registered successfully"})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": "Server error"}), 500


# =========================
# 🔓 LOGIN USER
# =========================
@auth_bp.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        username = data.get("username")
        password = data.get("password")

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute(
            "SELECT id, username, password, role FROM users WHERE username=?",
            (username,)
        )

        user = cursor.fetchone()
        conn.close()

        if not user:
            return jsonify({"error": "User not found"}), 404

        if user[2] != password:
            return jsonify({"error": "Invalid password"}), 401

        return jsonify({
            "id": user[0],
            "username": user[1],
            "role": user[3] if user[3] else "user"   # ✅ fallback safety
        })

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": "Server error"}), 500
    
@auth_bp.route("/debug-users", methods=["GET"])
def debug_users():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users")
    rows = cursor.fetchall()

    conn.close()

    print("\n===== 👤 USERS TABLE =====")
    for row in rows:
        print(row)
    print("=========================\n")

    return jsonify(rows)

@auth_bp.route("/get-users", methods=["GET"])
def get_users():
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute("SELECT id, username, role FROM users")
        rows = cursor.fetchall()

        conn.close()

        users = []
        for row in rows:
            users.append({
                "id": row[0],
                "username": row[1],
                "role": row[2]
            })

        return jsonify(users)

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": "Server error"}), 500
