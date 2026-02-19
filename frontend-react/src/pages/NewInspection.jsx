import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function NewInspection() {
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [inspectionDate, setInspectionDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // --- LOGIC ---
  const isFormValid = title.trim() !== "" && location.trim() !== "";

  const handleLogout = () => {
    // Clear local storage or session if needed
    navigate("/"); 
  };

  // Close profile dropdown when clicking outside
  const profileRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-100 font-sans selection:bg-blue-500/30">
      {/* ================= TOP NAV ================= */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-blue-500 font-bold text-lg tracking-tight">
              FactoryInspect AI
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <span className="cursor-pointer text-slate-400 hover:text-blue-500 transition-colors" onClick={() => navigate("/dashboard")}>Dashboard</span>
            <span className="text-blue-500 border-b-2 border-blue-500 pb-1 cursor-default">Inspections</span>
            <span className="text-slate-400 hover:text-blue-500 cursor-pointer transition-colors">Reports</span>
            <span className="text-slate-400 hover:text-blue-500 cursor-pointer transition-colors">Settings</span>
          </nav>

          {/* INSPECTOR PROFILE SECTION */}
          <div className="relative" ref={profileRef}>
            <div 
              className="flex items-center gap-3 cursor-pointer hover:bg-slate-800/50 p-1.5 rounded-full transition-all border border-transparent hover:border-slate-700"
              onClick={() => setShowProfile(!showProfile)}
            >
              <span className="text-sm hidden md:block font-medium">Marcus Chen</span>
              <div className="h-8 w-8 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400 text-xs font-bold shadow-inner">
                MC
              </div>
            </div>

            {/* PROFILE DROPDOWN */}
            {showProfile && (
              <div className="absolute right-0 mt-3 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-[60] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 border-b border-slate-800 bg-slate-800/30">
                  <p className="text-[10px] text-slate-500 uppercase tracking-[0.15em] font-black">Inspector Profile</p>
                </div>
                <div className="p-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-lg">MC</div>
                    <div>
                      <p className="font-bold text-sm">Marcus Chen</p>
                      <p className="text-[10px] text-slate-400">Senior Safety Auditor</p>
                    </div>
                  </div>
                  
                  <div className="pt-2 text-[12px] space-y-2 border-t border-slate-800/50 mt-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Employee ID</span>
                      <span className="text-slate-200 font-mono">#F-8829</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Shift</span>
                      <span className="text-slate-200">Morning (A1)</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleLogout}
                    className="w-full text-center py-2.5 text-sm text-red-400 hover:bg-red-950/30 rounded-lg transition-all font-bold border border-red-900/30 active:scale-95"
                  >
                    Logout Session
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-[1024px] mx-auto px-6 py-10 space-y-8">
        <div className="text-sm text-slate-500">
          <span className="text-blue-500 cursor-pointer hover:underline" onClick={() => navigate("/dashboard")}>Inspections</span> › <span className="text-slate-300">New Setup</span>
        </div>

        <div>
          <h1 className="text-4xl font-black tracking-tight">New Inspection Setup</h1>
          <p className="text-slate-400 mt-2">Initialize a new structural safety check for factory maintenance.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: SESSION INFO */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold mb-4 text-blue-500 text-[11px] uppercase tracking-[0.2em]">Session Info</h3>
              <div className="space-y-5 text-sm">
                <div>
                  <label className="text-slate-500 block mb-2 font-medium">Current Date</label>
                  <input
                    type="date"
                    value={inspectionDate}
                    onChange={(e) => setInspectionDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all [color-scheme:dark]"
                  />
                </div>
                <div>
                  <p className="text-slate-500 block mb-2 font-medium">Assigned Inspector</p>
                  <p className="font-semibold bg-slate-800/30 p-3 rounded-xl border border-slate-700/50 text-slate-200 text-center">
                    Marcus Chen
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="lg:col-span-2">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-8 shadow-xl">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-bold block mb-2">
                    Inspection Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                    placeholder="e.g. Q4 Structural Integrity Audit"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold block mb-2">
                    Location / Bay <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                    placeholder="e.g. North Wing - Line 4"
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 pt-4">
                <button
                  disabled={!isFormValid}
                  onClick={() => navigate("/inspection/camera", { state: { title, location } })}
                  className={`flex-1 font-bold py-4 rounded-xl shadow-lg transition-all duration-300 ${
                    isFormValid
                      ? "bg-blue-600 text-white shadow-blue-900/40 hover:bg-blue-500 active:scale-[0.98]"
                      : "bg-slate-800 text-slate-600 cursor-not-allowed opacity-50 shadow-none"
                  }`}
                >
                  Start Inspection
                </button>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition-colors border border-slate-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}