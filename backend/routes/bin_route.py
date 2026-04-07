from flask import Blueprint, request, jsonify
import sqlite3
import math
import os

bin_bp = Blueprint("bin_bp", __name__)

DB_PATH = "database/reports.db"

# =========================
# 📦 INIT DATABASE
# =========================
def init_bins():
    os.makedirs("database", exist_ok=True)

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS bins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            latitude REAL,
            longitude REAL,
            type TEXT
        )
    """)

    conn.commit()
    conn.close()

init_bins()


# =========================
# 🌱 SEED DATA (RUN ONCE)
# =========================
def seed_bins():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM bins")
    count = cursor.fetchone()[0]

    if count > 0:
        print("✅ Bins already seeded")
        conn.close()
        return

    bins_data = [

    # ♻️ RECYCLABLE (20)
    ("T Nagar Recycling Center", 13.0418, 80.2341, "recyclable"),
    ("Anna Nagar Recycling Hub", 13.0850, 80.2101, "recyclable"),
    ("Velachery Recycling Point", 12.9755, 80.2209, "recyclable"),
    ("Adyar Recycling Center", 13.0067, 80.2570, "recyclable"),
    ("Guindy Recycling Station", 13.0105, 80.2207, "recyclable"),
    ("Tambaram Recycling Hub", 12.9249, 80.1275, "recyclable"),
    ("Porur Recycling Unit", 13.0350, 80.1580, "recyclable"),
    ("OMR Recycling Point", 12.9121, 80.2279, "recyclable"),
    ("Perambur Recycling Center", 13.1186, 80.2321, "recyclable"),
    ("Mylapore Recycling Station", 13.0339, 80.2697, "recyclable"),
    ("Ashok Nagar Recycling", 13.0373, 80.2123, "recyclable"),
    ("Kodambakkam Recycling", 13.0521, 80.2270, "recyclable"),
    ("Chromepet Recycling", 12.9516, 80.1462, "recyclable"),
    ("Guindy Industrial Recycling", 13.0130, 80.2100, "recyclable"),
    ("Thoraipakkam Recycling", 12.9416, 80.2360, "recyclable"),
    ("Sholinganallur Recycling", 12.9010, 80.2279, "recyclable"),
    ("Medavakkam Recycling", 12.9180, 80.1920, "recyclable"),
    ("Ambattur Recycling", 13.1143, 80.1548, "recyclable"),
    ("Avadi Recycling", 13.1147, 80.1098, "recyclable"),
    ("Redhills Recycling", 13.1865, 80.1999, "recyclable"),

    # 🌱 ORGANIC (20)
    ("Adyar Organic Bin", 13.0067, 80.2570, "organic"),
    ("Besant Nagar Organic Unit", 13.0003, 80.2668, "organic"),
    ("T Nagar Organic Waste Point", 13.0418, 80.2341, "organic"),
    ("Anna Nagar Organic Center", 13.0850, 80.2101, "organic"),
    ("Velachery Organic Bin", 12.9755, 80.2209, "organic"),
    ("Tambaram Organic Disposal", 12.9249, 80.1275, "organic"),
    ("Porur Organic Station", 13.0350, 80.1580, "organic"),
    ("Guindy Organic Bin", 13.0105, 80.2207, "organic"),
    ("OMR Organic Waste Point", 12.9121, 80.2279, "organic"),
    ("Perungudi Organic Center", 12.9600, 80.2400, "organic"),
    ("Ashok Nagar Organic", 13.0373, 80.2123, "organic"),
    ("Kodambakkam Organic", 13.0521, 80.2270, "organic"),
    ("Chromepet Organic", 12.9516, 80.1462, "organic"),
    ("Thoraipakkam Organic", 12.9416, 80.2360, "organic"),
    ("Sholinganallur Organic", 12.9010, 80.2279, "organic"),
    ("Medavakkam Organic", 12.9180, 80.1920, "organic"),
    ("Ambattur Organic", 13.1143, 80.1548, "organic"),
    ("Avadi Organic", 13.1147, 80.1098, "organic"),
    ("Redhills Organic", 13.1865, 80.1999, "organic"),
    ("Perambur Organic", 13.1186, 80.2321, "organic"),

    # ⚠️ HAZARDOUS (20)
    ("Guindy Hazardous Unit", 13.0105, 80.2207, "hazardous"),
    ("Ambattur Hazardous Facility", 13.1143, 80.1548, "hazardous"),
    ("Manali Hazardous Disposal", 13.1665, 80.2580, "hazardous"),
    ("Perambur Hazardous Unit", 13.1186, 80.2321, "hazardous"),
    ("Tondiarpet Hazardous Center", 13.1340, 80.2890, "hazardous"),
    ("Tambaram Hazardous Zone", 12.9249, 80.1275, "hazardous"),
    ("Velachery Hazardous Point", 12.9755, 80.2209, "hazardous"),
    ("Porur Hazardous Disposal", 13.0350, 80.1580, "hazardous"),
    ("OMR Hazardous Station", 12.9121, 80.2279, "hazardous"),
    ("Anna Nagar Hazardous Unit", 13.0850, 80.2101, "hazardous"),
    ("Ashok Nagar Hazardous", 13.0373, 80.2123, "hazardous"),
    ("Kodambakkam Hazardous", 13.0521, 80.2270, "hazardous"),
    ("Chromepet Hazardous", 12.9516, 80.1462, "hazardous"),
    ("Thoraipakkam Hazardous", 12.9416, 80.2360, "hazardous"),
    ("Sholinganallur Hazardous", 12.9010, 80.2279, "hazardous"),
    ("Medavakkam Hazardous", 12.9180, 80.1920, "hazardous"),
    ("Avadi Hazardous", 13.1147, 80.1098, "hazardous"),
    ("Redhills Hazardous", 13.1865, 80.1999, "hazardous"),
    ("Perungudi Hazardous", 12.9600, 80.2400, "hazardous"),
    ("Mylapore Hazardous", 13.0339, 80.2697, "hazardous"),

    # 🗑️ GENERAL (20)
    ("T Nagar Public Bin", 13.0418, 80.2341, "general"),
    ("Adyar Public Bin", 13.0067, 80.2570, "general"),
    ("Velachery Public Bin", 12.9755, 80.2209, "general"),
    ("Anna Nagar Public Bin", 13.0850, 80.2101, "general"),
    ("Guindy Public Bin", 13.0105, 80.2207, "general"),
    ("Tambaram Public Bin", 12.9249, 80.1275, "general"),
    ("Porur Public Bin", 13.0350, 80.1580, "general"),
    ("OMR Public Bin", 12.9121, 80.2279, "general"),
    ("Perambur Public Bin", 13.1186, 80.2321, "general"),
    ("Mylapore Public Bin", 13.0339, 80.2697, "general"),
    ("Ashok Nagar Public Bin", 13.0373, 80.2123, "general"),
    ("Kodambakkam Public Bin", 13.0521, 80.2270, "general"),
    ("Chromepet Public Bin", 12.9516, 80.1462, "general"),
    ("Thoraipakkam Public Bin", 12.9416, 80.2360, "general"),
    ("Sholinganallur Public Bin", 12.9010, 80.2279, "general"),
    ("Medavakkam Public Bin", 12.9180, 80.1920, "general"),
    ("Ambattur Public Bin", 13.1143, 80.1548, "general"),
    ("Avadi Public Bin", 13.1147, 80.1098, "general"),
    ("Redhills Public Bin", 13.1865, 80.1999, "general"),
    ("Perungudi Public Bin", 12.9600, 80.2400, "general"),

    # 🔌 E-WASTE (20)
    ("Adyar E-Waste Center", 13.0067, 80.2570, "ewaste"),
    ("T Nagar E-Waste Hub", 13.0418, 80.2341, "ewaste"),
    ("Velachery E-Waste Point", 12.9755, 80.2209, "ewaste"),
    ("Anna Nagar E-Waste Center", 13.0850, 80.2101, "ewaste"),
    ("Guindy E-Waste Facility", 13.0105, 80.2207, "ewaste"),
    ("Tambaram E-Waste Station", 12.9249, 80.1275, "ewaste"),
    ("Porur E-Waste Unit", 13.0350, 80.1580, "ewaste"),
    ("OMR E-Waste Hub", 12.9121, 80.2279, "ewaste"),
    ("Perungudi E-Waste Center", 12.9600, 80.2400, "ewaste"),
    ("Ambattur E-Waste Facility", 13.1143, 80.1548, "ewaste"),
    ("Ashok Nagar E-Waste", 13.0373, 80.2123, "ewaste"),
    ("Kodambakkam E-Waste", 13.0521, 80.2270, "ewaste"),
    ("Chromepet E-Waste", 12.9516, 80.1462, "ewaste"),
    ("Thoraipakkam E-Waste", 12.9416, 80.2360, "ewaste"),
    ("Sholinganallur E-Waste", 12.9010, 80.2279, "ewaste"),
    ("Medavakkam E-Waste", 12.9180, 80.1920, "ewaste"),
    ("Avadi E-Waste", 13.1147, 80.1098, "ewaste"),
    ("Redhills E-Waste", 13.1865, 80.1999, "ewaste"),
    ("Perambur E-Waste", 13.1186, 80.2321, "ewaste"),
    ("Mylapore E-Waste", 13.0339, 80.2697, "ewaste"),
    ]

    cursor.executemany("""
        INSERT INTO bins (name, latitude, longitude, type)
        VALUES (?, ?, ?, ?)
    """, bins_data)

    conn.commit()
    conn.close()

    print("🔥 100 REALISTIC bins seeded successfully")


# 👉 RUN ONCE
#seed_bins()


# =========================
# 📏 DISTANCE FUNCTION
# =========================
def haversine(lat1, lon1, lat2, lon2):
    R = 6371

    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)

    a = math.sin(dlat / 2) ** 2 + \
        math.cos(math.radians(lat1)) * \
        math.cos(math.radians(lat2)) * \
        math.sin(dlon / 2) ** 2

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return R * c


# =========================
# 🚀 NEAREST BINS
# =========================
@bin_bp.route("/nearest-bin", methods=["GET"])
def nearest_bin():
    try:
        user_lat = float(request.args.get("lat"))
        user_lon = float(request.args.get("lon"))
        bin_type = request.args.get("type")

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        if bin_type:
            cursor.execute(
                "SELECT name, latitude, longitude FROM bins WHERE type=?",
                (bin_type,)
            )
        else:
            cursor.execute("SELECT name, latitude, longitude FROM bins")

        bins = cursor.fetchall()
        conn.close()

        results = []

        for name, lat, lon in bins:
            dist = haversine(user_lat, user_lon, lat, lon)

            results.append({
                "name": name,
                "latitude": lat,
                "longitude": lon,
                "distance_km": round(dist, 2)
            })

        results.sort(key=lambda x: x["distance_km"])

        return jsonify(results[:5])

    except Exception as e:
        print("❌ ERROR:", e)
        return jsonify({"error": "Server error"}), 500


# =========================
# 🌍 ALL BINS (MAP)
# =========================
@bin_bp.route("/all-bins", methods=["GET"])
def get_all_bins():
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute("SELECT name, latitude, longitude, type FROM bins")
        rows = cursor.fetchall()

        conn.close()

        bins = []
        for row in rows:
            bins.append({
                "name": row[0],
                "latitude": row[1],
                "longitude": row[2],
                "type": row[3]
            })

        return jsonify(bins)

    except Exception as e:
        print("❌ ERROR:", e)
        return jsonify({"error": "Server error"}), 500