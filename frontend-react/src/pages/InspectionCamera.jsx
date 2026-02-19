import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // Added useLocation
import { detectImage } from "../api";

export default function InspectionCamera() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const navigate = useNavigate();
  
  // ================= GET DATA FROM PREVIOUS PAGE =================
  const navLocation = useLocation();
  const title = navLocation.state?.title || "New Inspection";
  const locationName = navLocation.state?.location || "General Area";

  const [images, setImages] = useState([]);
  const [facingMode, setFacingMode] = useState("environment");

  // ================= START / RESTART CAMERA =================
  useEffect(() => {
    async function startCamera() {
      try {
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode },
        });

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    }

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, [facingMode]);

  // ================= FLIP CAMERA =================
  function flipCamera() {
    setFacingMode((prev) =>
      prev === "environment" ? "user" : "environment"
    );
  }

  // ================= CAPTURE PHOTO =================
  function capturePhoto() {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      if (blob) setImages((prev) => [...prev, blob]);
    }, "image/jpeg");
  }

  // ================= UPLOAD FROM GALLERY =================
  function uploadImages(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setImages((prev) => [...prev, ...files]);
  }

  // ================= REMOVE IMAGE =================
  function removeImage(index) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  // ================= ANALYZE IMAGES =================
  async function analyzeImages() {
    if (!images.length) return;

    navigate("/inspection/progress", {
      state: { images, title, locationName }, // Passing data forward too
    });

    try {
      const results = [];

      for (const img of images) {
        const res = await detectImage(img);
        
        // Convert the current blob/file to base64 for persistent preview
        const reader = new FileReader();
        const base64Promise = new Promise((resolve) => {
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(img);
        });
        
        const base64Image = await base64Promise;

        results.push({
          ...res,
          preview: base64Image // Attach base64 string for the next page
        });
      }

      sessionStorage.setItem(
        "inspectionResults",
        JSON.stringify(results)
      );
    } catch (err) {
      console.error("AI analysis failed:", err);
      alert("AI analysis failed");
      navigate(-1);
    }
  }

  // ================= UI =================
  return (
    <div className="bg-[#0f172a] h-screen overflow-hidden flex flex-col lg:flex-row text-slate-100">

      {/* ================= CAMERA AREA ================= */}
      <div className="flex-1 h-full flex flex-col">

        {/* HEADER - DYNAMICALLY UPDATED */}
        <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-blue-500/10 shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)}>
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div>
              <h1 className="font-bold text-sm md:text-base">
                {title}
              </h1>
              <p className="text-xs text-slate-400 uppercase tracking-wider">
                {locationName}
              </p>
            </div>
          </div>

          <span className="text-emerald-400 text-xs font-bold flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            LIVE
          </span>
        </header>

        {/* VIDEO */}
        <div className="relative flex-1 bg-black overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-56 h-56 md:w-64 md:h-64 border-2 border-blue-500/40 rounded-xl" />
          </div>
        </div>

        {/* CONTROLS */}
        <div className="h-28 md:h-32 flex items-center justify-around border-t border-white/10 bg-[#0f172a] shrink-0">
          <label className="cursor-pointer text-center">
            <span className="material-symbols-outlined">image</span>
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={uploadImages}
            />
            <p className="text-xs mt-1 text-slate-400">Gallery</p>
          </label>

          <button
            onClick={capturePhoto}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-white flex items-center justify-center transition-transform active:scale-90"
          >
            <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-white shadow-lg" />
          </button>

          <button onClick={flipCamera} className="text-center">
            <span className="material-symbols-outlined">cameraswitch</span>
            <p className="text-xs mt-1 text-slate-400">Flip</p>
          </button>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* ================= ASSET PANEL ================= */}
      <aside className="w-full lg:w-96 h-full border-t lg:border-t-0 lg:border-l border-blue-500/10 bg-[#0f172a] flex flex-col">

        <div className="p-4 md:p-6 border-b border-blue-500/10 flex justify-between shrink-0">
          <div>
            <h2 className="font-bold">Review Assets</h2>
            <p className="text-sm text-slate-400">
              {images.length} items captured
            </p>
          </div>
          <button
            onClick={() => setImages([])}
            className="text-blue-500 text-sm font-bold hover:text-blue-400"
          >
            Clear All
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-4">
          <div className="grid grid-cols-2 gap-4">
            {images.map((img, i) => (
              <div
                key={i}
                className="relative h-40 bg-slate-900 rounded-lg overflow-hidden border border-slate-800"
              >
                <img
                  src={URL.createObjectURL(img)}
                  className="w-full h-full object-cover"
                  alt="captured"
                />
                <button
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 bg-black/70 rounded-full p-1 hover:bg-red-500 transition-colors"
                >
                  <span className="material-symbols-outlined text-xs">
                    close
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ANALYZE BUTTON */}
        <div className="p-4 md:p-6 border-t border-blue-500/10 shrink-0">
          <button
            onClick={analyzeImages}
            disabled={!images.length}
            className="w-full bg-blue-600 hover:bg-blue-500 py-3 md:py-4 rounded-xl font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-900/20"
          >
            Analyze {images.length} Images
          </button>

          <p className="text-center text-[10px] text-slate-500 mt-3 uppercase tracking-widest">
            AI Processing Powered by FactorySense™
          </p>
        </div>
      </aside>
    </div>
  );
}