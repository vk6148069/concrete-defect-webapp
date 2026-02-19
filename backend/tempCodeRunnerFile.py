from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
import cv2
import numpy as np
import uuid
import os

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model (later replace with your trained best.pt)
model = YOLO("yolov8m.pt")  # placeholder for now

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents = await file.read()
    image = np.frombuffer(contents, np.uint8)
    image = cv2.imdecode(image, cv2.IMREAD_COLOR)

    results = model(image)

    save_name = f"{uuid.uuid4()}.jpg"
    save_path = os.path.join(UPLOAD_DIR, save_name)

    annotated = results[0].plot()
    cv2.imwrite(save_path, annotated)

    return {
        "result_image": save_name,
        "detections": results[0].boxes.data.tolist()
    }
