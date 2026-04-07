import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image

# Device
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# ✅ CLASS LABELS (must match training)
class_names = ['ewaste', 'general', 'hazardous', 'organic', 'recyclable']

# =========================
# LOAD MODEL (ONLY ONCE)
# =========================
def load_model():
    model = models.resnet50(weights=None)
    model.fc = nn.Linear(model.fc.in_features, len(class_names))

    model.load_state_dict(
        torch.load("models/resnet50_new.pth", map_location=device)
    )

    model.to(device)
    model.eval()

    print("✅ ResNet model loaded successfully")

    return model

model = load_model()

# =========================
# TRANSFORM
# =========================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        [0.485, 0.456, 0.406],
        [0.229, 0.224, 0.225]
    )
])

# =========================
# PREDICT FUNCTION
# =========================
def predict_waste(image_path):
    try:
        image = Image.open(image_path).convert("RGB")
        image = transform(image).unsqueeze(0).to(device)

        with torch.no_grad():
            output = model(image)
            probs = torch.softmax(output, dim=1)

            confidence, predicted = torch.max(probs, 1)

        waste_type = class_names[predicted.item()]
        confidence = round(float(confidence.item()), 2)

        return waste_type, confidence

    except Exception as e:
        print("❌ CNN ERROR:", e)
        return "Unknown", 0.0