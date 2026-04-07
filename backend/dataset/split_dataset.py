import os
import shutil
import random

source_dir = "dataset_raw"   # your current dataset
train_dir = "dataset/train"
val_dir = "dataset/val"

split_ratio = 0.8  # 80% train, 20% val

classes = os.listdir(source_dir)

for cls in classes:
    os.makedirs(os.path.join(train_dir, cls), exist_ok=True)
    os.makedirs(os.path.join(val_dir, cls), exist_ok=True)

    images = os.listdir(os.path.join(source_dir, cls))
    random.shuffle(images)

    split = int(len(images) * split_ratio)

    train_imgs = images[:split]
    val_imgs = images[split:]

    for img in train_imgs:
        shutil.copy(
            os.path.join(source_dir, cls, img),
            os.path.join(train_dir, cls, img)
        )

    for img in val_imgs:
        shutil.copy(
            os.path.join(source_dir, cls, img),
            os.path.join(val_dir, cls, img)
        )

print("Dataset split done ✅")