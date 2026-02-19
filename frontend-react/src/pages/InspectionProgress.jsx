import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { detectImage } from "../api";

export default function InspectionProgress() {
  const navigate = useNavigate();
  const location = useLocation();

  // Images passed from InspectionCamera
  const images = location.state?.images || [];
  const totalImages = images.length;

  // ================= STATE =================
  const [progress, setProgress] = useState(0); // %
  const [processed, setProcessed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [eta, setEta] = useState(null);
  const [queueStatus, setQueueStatus] = useState([]);

  // ================= REFS =================
  const pauseRef = useRef(false);
  const startTimeRef = useRef(Date.now());

  // ================= SAFETY CHECK =================
  useEffect(() => {
    if (!images.length) {
      alert("No images found. Please capture images first.");
      navigate("/inspection/camera");
    }
  }, []);

  // ================= MAIN ANALYSIS =================
  useEffect(() => {
    if (!images.length) return;

    async function analyzeImages() {
      const results = [];

      for (let i = 0; i < images.length; i++) {
        while (pauseRef.current) {
          await new Promise((r) => setTimeout(r, 300));
        }

        setQueueStatus((prev) => {
          const updated = [...prev];
          updated[i] = "Processing";
          return updated;
        });

        const res = await detectImage(images[i]);
        results.push(res);

        setQueueStatus((prev) => {
          const updated = [...prev];
          updated[i] = "Completed";
          return updated;
        });

        const done = i + 1;
        const percent = Math.round((done / totalImages) * 100);

        setProcessed(done);
        setProgress(percent);

        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        const avgPerImage = elapsed / done;
        const remaining = totalImages - done;
        setEta(Math.ceil(avgPerImage * remaining));
      }

      setCompleted(true);
      setEta(0);

      sessionStorage.setItem(
        "inspectionResults",
        JSON.stringify(results)
      );
    }

    analyzeImages();
  }, []);

  // ================= PAUSE / RESUME =================
  function togglePause() {
    pauseRef.current = !pauseRef.current;
    setPaused(pauseRef.current);
  }

  // ================= UI =================
  return (
    <div className="bg-background-dark min-h-screen text-slate-100 flex flex-col">

      {/* HEADER */}
      <header className="border-b border-slate-800 px-6 py-4 flex justify-between">
        <h1 className="font-bold text-lg">Factory Inspection System</h1>
        <span className="text-primary text-sm font-bold">
          {completed ? "COMPLETED" : "REAL-TIME"}
        </span>
      </header>

      {/* MAIN */}
      <main className="flex-1 flex flex-col lg:flex-row gap-8 p-8">

        {/* LEFT – PROGRESS */}
        <div className="flex-1 bg-[#161d2b] rounded-2xl border border-slate-800 p-8 flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold mb-2">
            Infrastructure Defect Analysis
          </h2>

          <p className="text-primary mb-6">
            {paused
              ? "Analysis paused"
              : completed
              ? "Analysis complete"
              : eta !== null
              ? `Estimated time remaining: ${eta}s`
              : "Calculating ETA…"}
          </p>

          <div className="relative w-64 h-64 flex items-center justify-center mb-8">
            <div className="absolute inset-0 rounded-full border-8 border-slate-700" />
            <div
              className="absolute inset-0 rounded-full border-8 border-primary"
              style={{
                clipPath: `inset(${100 - progress}% 0 0 0)`,
              }}
            />
            <div className="text-center">
              <p className="text-6xl font-black">{progress}%</p>
              <p className="text-slate-400 text-sm">Complete</p>
            </div>
          </div>

          <div className="w-full">
            <div className="flex justify-between text-sm mb-1">
              <span>Overall Progress</span>
              <span>
                {processed} / {totalImages} Images
              </span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT – QUEUE */}
        <aside className="w-full lg:w-[420px] bg-[#161d2b] rounded-2xl border border-slate-800 p-6 flex flex-col">
          <h3 className="font-bold mb-4">Processing Queue</h3>

          {/* ✅ INVISIBLE SCROLLBAR */}
          <div className="flex-1 max-h-[320px] space-y-2 overflow-y-auto text-sm pr-2 no-scrollbar">
            {images.map((_, i) => (
              <p
                key={i}
                className={
                  queueStatus[i] === "Completed"
                    ? "text-emerald-400"
                    : queueStatus[i] === "Processing"
                    ? "text-primary"
                    : "text-slate-500"
                }
              >
                Image_{i + 1}.jpg – {queueStatus[i] || "Waiting"}
              </p>
            ))}
          </div>

          <button
            onClick={togglePause}
            disabled={completed}
            className="mt-6 bg-primary py-3 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <span className="material-symbols-outlined">
              {paused ? "play_arrow" : "pause"}
            </span>
            {paused ? "Resume Analysis" : "Pause Analysis"}
          </button>

          <button
            disabled={!completed}
            onClick={() => navigate("/inspection/analysis")}
            className="mt-3 border border-slate-700 py-2 rounded-xl text-sm disabled:opacity-40"
          >
            View System Logs
          </button>
        </aside>
      </main>
    </div>
  );
}
