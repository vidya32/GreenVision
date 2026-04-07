from flask import Flask
from routes.classify_route import classify_bp
from routes.dump_report_route import dump_bp
from routes.bin_route import bin_bp
from routes.trend_route import trend_bp
from routes.chatbot_route import chatbot_bp
from routes.auth_route import auth_bp
from flask import send_from_directory
import sqlite3
from flask import send_from_directory


app = Flask(__name__)


def init_users():
    conn = sqlite3.connect("database/reports.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            role TEXT DEFAULT 'user'
        )
    """)

    conn.commit()
    conn.close()
    print("✅ Users table ready")

init_users()

def update_reports_table():
    conn = sqlite3.connect("database/reports.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            image TEXT,
            lat REAL,
            lon REAL,
            description TEXT,
            severity TEXT,
            waste_type TEXT,
            confidence REAL,
            status TEXT DEFAULT 'pending',
            user_id INTEGER,
            username TEXT
        )
    """)

    conn.commit()
    conn.close()
    print("✅ Reports table updated")

update_reports_table()
# register our test route
app.register_blueprint(classify_bp)
app.register_blueprint(dump_bp)
app.register_blueprint(bin_bp)
app.register_blueprint(trend_bp)
app.register_blueprint(chatbot_bp)
app.register_blueprint(auth_bp)


@app.route("/")
def home():
    return "GreenVision backend is running!"

@app.route('/uploads/<path:filename>')
def serve_file(filename):
    return send_from_directory('uploads', filename)

@app.route('/uploads/dump_reports/<filename>')
def serve_image(filename):
    return send_from_directory('uploads/dump_reports', filename)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
