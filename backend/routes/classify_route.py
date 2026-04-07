from flask import Blueprint, request, jsonify
import os
import sqlite3

# ✅ Model import
from services.cnn_service import predict_waste

classify_bp = Blueprint("classify_bp", __name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

DB_PATH = "database/reports.db"


# ====================================================
# ROUTE 1 — TEST
# ====================================================
@classify_bp.route("/classify-test", methods=["POST"])
def classify_test():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    image = request.files["image"]
    path = os.path.join(UPLOAD_FOLDER, image.filename)
    image.save(path)

    return jsonify({
        "message": "Image received",
        "path": path
    })


# ====================================================
# ROUTE 2 — CLASSIFY ONLY
# ====================================================
@classify_bp.route("/classify-waste", methods=["POST"])
def classify_waste():

    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    image = request.files["image"]
    img_path = os.path.join(UPLOAD_FOLDER, image.filename)
    image.save(img_path)

    predicted_label, confidence = predict_waste(img_path)

    instructions = {
        "organic": [
            "Separate food waste from plastics",
            "Place in organic bin"
        ],
        "recyclable": [
            "Clean before disposal",
            "Place in recycling bin"
        ],
        "hazardous": [
            "Handle carefully",
            "Dispose at hazardous center"
        ],
        "ewaste": [
            "Do not mix with normal waste",
            "Take to e-waste center"
        ],
        "general": [
            "Check recyclability",
            "Dispose in general bin"
        ]
    }

    return jsonify({
        "predicted_class": predicted_label,
        "confidence": confidence,
        "instructions": instructions.get(predicted_label, [])
    })


