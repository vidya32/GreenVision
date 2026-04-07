from PIL import Image
import torch
from torchvision import transforms

# ImageNet normalization values
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

def preprocess_image(image_path):
    """
    Loads image and converts it into a tensor ready for CNN inference.
    """
    img = Image.open(image_path).convert("RGB")
    img_tensor = transform(img)
    img_tensor = img_tensor.unsqueeze(0)  # add batch dimension
    return img_tensor
