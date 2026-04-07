import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image

# class names (VERY IMPORTANT — from your training output)
class_names = ['ewaste', 'general', 'hazardous', 'organic', 'recyclable']

# device
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# load model
model = models.resnet50(weights=None)
model.fc = nn.Linear(model.fc.in_features, len(class_names))

model.load_state_dict(torch.load("resnet50_new.pth", map_location=device))
model.to(device)
model.eval()

# transform (MUST match training)
transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485,0.456,0.406],
                         [0.229,0.224,0.225])
])

# load test image (PUT ANY IMAGE PATH HERE)
img_path = "test.jpg"

image = Image.open(img_path).convert("RGB")
image = transform(image).unsqueeze(0).to(device)

# predict
with torch.no_grad():
    output = model(image)
    probs = torch.softmax(output, dim=1)
    confidence, predicted = torch.max(probs, 1)

print("\nPrediction:", class_names[predicted.item()])
print("Confidence:", confidence.item())