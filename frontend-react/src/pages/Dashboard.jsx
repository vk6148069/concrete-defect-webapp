import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark min-h-screen text-slate-100">

      {/* ================= TOP NAV ================= */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5 text-primary">
              <span className="material-symbols-outlined text-3xl font-bold">
                factory
              </span>
              <h1 className="text-xl font-bold tracking-tight text-white">
                FactoryInspect
              </h1>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <span className="text-primary text-sm font-semibold">
                Dashboard
              </span>
              <span className="text-slate-400 text-sm">Inspections</span>
              <span className="text-slate-400 text-sm">Reports</span>
              <span className="text-slate-400 text-sm">Schedule</span>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                search
              </span>
              <input
                className="bg-slate-800/50 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary w-64"
                placeholder="Search serials..."
              />
            </div>

            <span className="material-symbols-outlined text-slate-400">
              notifications
            </span>

            <div className="h-8 w-8 rounded-full bg-primary/30" />
          </div>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="max-w-[1200px] mx-auto px-6 py-8">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex gap-5 items-center">
            <div className="size-20 rounded-2xl bg-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">
                person
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-bold">John Doe</h2>
              <p className="text-slate-400">Lead Field Inspector</p>
              <div className="flex items-center gap-2 mt-1 text-sm text-primary">
                <span className="material-symbols-outlined text-sm">
                  location_on
                </span>
                <span>North Assembly Wing - Plant 04</span>
                <span className="opacity-40">•</span>
                <span>Oct 24, 2023</span>
              </div>
            </div>
          </div>

          {/* ✅ ROUTE CONNECTED BUTTON */}
          <button
            onClick={() => navigate("/inspection/new")}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-3.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/25"
          >
            <span className="material-symbols-outlined">
              add_circle
            </span>
            Start New Inspection
          </button>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="space-y-6">

            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800">
              <p className="text-slate-400 text-sm">Total Inspections</p>
              <p className="text-3xl font-bold mt-1">124</p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800">
              <p className="text-slate-400 text-sm">Defects Found</p>
              <p className="text-3xl font-bold mt-1">18</p>
            </div>

            <div className="bg-slate-800/50 rounded-2xl border border-slate-800 overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex justify-between">
                <h3 className="text-sm font-bold uppercase text-slate-400">
                  Plant Layout
                </h3>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                  LIVE
                </span>
              </div>
              <div className="h-48 bg-slate-900 relative">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1152d4_1px,transparent_1px)] [background-size:20px_20px]" />
                <div className="absolute top-1/2 left-1/3 size-3 bg-primary rounded-full animate-pulse" />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-2 bg-slate-800/50 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between">
              <h3 className="text-lg font-bold">Recent Inspections</h3>
              <span className="text-primary text-sm font-semibold">
                View All
              </span>
            </div>

            {[
              "HVAC System B-12 Internal",
              "High Voltage Panel #04",
              "Cooling Tower Water Line",
              "Main Conveyor Belt X-200",
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 flex justify-between items-center border-b border-slate-800 hover:bg-slate-800/80"
              >
                <div>
                  <p className="font-bold">{item}</p>
                  <p className="text-sm text-slate-400">
                    Section • Oct 23, 2023
                  </p>
                </div>
                <span className="text-emerald-400 text-xs font-bold">
                  Submitted
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
