import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function InspectionAnalysis() {
  const navigate = useNavigate();

  // ================= REAL DATA =================
  const [results, setResults] = useState(
    JSON.parse(sessionStorage.getItem("inspectionResults") || "[]")
  );

  const [selectedImage, setSelectedImage] = useState(null);

  // ================= HELPERS =================
  function formatText(text = "") {
    return text
      .replace(/_/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
  }

  // ================= DELETE IMAGE =================
  function deleteImage(index) {
    const updated = results.filter((_, i) => i !== index);
    setResults(updated);
    sessionStorage.setItem(
      "inspectionResults",
      JSON.stringify(updated)
    );
  }

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-100">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#111722]">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-bold text-lg text-blue-500">InspectAI Pro</h1>

          <nav className="hidden md:flex gap-8 text-sm">
            <span className="hover:text-blue-500 cursor-pointer text-slate-400">Dashboard</span>
            <span className="text-blue-500 font-semibold border-b-2 border-blue-500 pb-1">
              Inspections
            </span>
            <span className="hover:text-blue-500 cursor-pointer text-slate-400">Assets</span>
            <span className="hover:text-blue-500 cursor-pointer text-slate-400">Reports</span>
          </nav>

          <div className="h-9 w-9 rounded-full bg-blue-500/30 border border-blue-500/50" />
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="max-w-[1600px] mx-auto px-6 py-8 space-y-8">

        {/* Breadcrumb */}
        <div className="text-sm text-slate-400">
          Factory Root › Sector 7-G ›{" "}
          <span className="text-white font-semibold">
            AI Defect Results
          </span>
        </div>

        {/* Title */}
        <div className="flex flex-wrap justify-between gap-6">
          <div>
            <h2 className="text-4xl font-black text-white">AI Defect Results</h2>
            <p className="text-slate-400 mt-2">
              {results.length} images analyzed using AI inspection
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/report/preview")}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold shadow-lg shadow-blue-900/20 transition"
            >
              Approve All
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex justify-between items-center bg-[#1a2130] p-4 rounded-xl border border-slate-800">
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-sm font-bold">
            AI Overlay
          </button>

          <div className="text-sm text-slate-400">
            Sort by: <span className="text-white">Inspection Order</span>
          </div>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {results.map((img, i) => {
            const topDefect = img.defects?.[0];

            // 🔥 PREVIEW FIX (THIS IS WHY IMAGE WORKS)
            const previewSrc = img.preview || img.image_url;

            return (
              <div
                key={i}
                className="bg-[#1a2130] rounded-xl border border-slate-800 overflow-hidden hover:border-blue-500 transition"
              >
                {/* IMAGE */}
                <div className="h-48 bg-black">
                  <img
                    src={previewSrc}
                    alt={`Inspection ${i + 1}`}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400x300?text=Preview+Unavailable";
                    }}
                  />
                </div>

                {/* CONTENT */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-bold">Image #{i + 1}</h3>

                    <p className="text-xs text-slate-400">
                      {topDefect
                        ? formatText(topDefect.type)
                        : "No defects detected"}
                    </p>
                  </div>

                  {topDefect && (
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>
                        Severity:{" "}
                        <span className="text-white font-bold">
                          {formatText(topDefect.severity)}
                        </span>
                      </span>
                      <span>
                        Confidence:{" "}
                        <span className="text-white font-bold">
                          {Math.round(topDefect.confidence * 100)}%
                        </span>
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedImage(img)}
                      className="py-2 rounded-lg bg-blue-500/10 text-blue-400 font-bold text-xs hover:bg-blue-500/20"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => deleteImage(i)}
                      className="py-2 rounded-lg bg-red-500/10 text-red-400 font-bold text-xs hover:bg-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-slate-800 text-sm text-slate-400">
          Showing {results.length} AI-detected results
        </div>
      </main>

      {/* ================= DETAILS MODAL ================= */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-[#161d2b] rounded-2xl w-full max-w-2xl border border-slate-800">

            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h2 className="font-bold text-xl">Defect Details</h2>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-2xl text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* IMAGE */}
              <div className="bg-black rounded-xl overflow-hidden">
                <img
                  src={selectedImage.preview || selectedImage.image_url}
                  alt="Defect Preview"
                  className="w-full max-h-[400px] object-contain"
                />
              </div>

              {/* DEFECT LIST */}
              {selectedImage.defects?.length ? (
                selectedImage.defects.map((d, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-slate-800/60 p-4 rounded-xl"
                  >
                    <span className="font-bold text-blue-400">
                      {formatText(d.type)}
                    </span>

                    <div className="text-right text-sm text-slate-300">
                      <div>Severity: {formatText(d.severity)}</div>
                      <div>
                        Confidence: {Math.round(d.confidence * 100)}%
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-emerald-400 text-sm">
                  No defects detected in this image.
                </p>
              )}

              <button
                onClick={() => setSelectedImage(null)}
                className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
