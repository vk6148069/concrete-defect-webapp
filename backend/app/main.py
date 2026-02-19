from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
import os, uuid, shutil

app = FastAPI(title="Factory Infrastructure Inspection Backend")

# ================= CORS =================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= PATHS =================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_DIR = os.path.join(BASE_DIR, "..", "uploads")
MODEL_PATH = os.path.join(BASE_DIR, "..", "model", "best.pt")

os.makedirs(UPLOAD_DIR, exist_ok=True)

# ================= LOAD MODEL =================
model = YOLO(MODEL_PATH)
print("✅ YOLO model loaded")

# ================= HEALTH =================
@app.get("/")
def root():
    return {"status": "ok", "model_loaded": True}

# ================= DETECT =================
@app.post("/detect")
async def detect(file: UploadFile = File(...)):
    image_id = str(uuid.uuid4())

    ext = os.path.splitext(file.filename)[-1].lower()
    if ext not in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:
        ext = ".jpg"

    filename = f"{image_id}{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # 🔥 YOLO inference (NO boxes, NO save)
    results = model(filepath, save=False, show=False)

    defects = []

    for r in results:
        for box in r.boxes:
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])

            defects.append({
                "type": model.names[cls_id],
                "severity": (
                    "High" if conf >= 0.8 else
                    "Medium" if conf >= 0.5 else
                    "Low"
                ),
                "confidence": round(conf, 2)
            })

    return {
        "image_id": image_id,
        "image_url": f"http://127.0.0.1:9000/uploads/{filename}",
        "defects": defects
    }
