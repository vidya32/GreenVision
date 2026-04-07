from ultralytics import YOLO
import os

# This loads YOLO model later (placeholder for now)
def load_yolo_model():
    model_path = os.path.join("models", "yolov8n.pt")  # use nano model for speed
    if not os.path.exists(model_path):
        print("YOLO model not found. Please download yolov8n.pt into models/")
        return None
    model = YOLO(model_path)
    return model

# Detect objects in an image
def detect_objects(model, image_path):
    if model is None:
        return {"error": "YOLO model not loaded"}
    
    results = model(image_path)
    detections = []

    for r in results:
        for box in r.boxes:
            cls = int(box.cls[0])
            conf = float(box.conf[0])
            detections.append({
                "class_id": cls,
                "confidence": conf
            })
    
    return {"detections": detections}
