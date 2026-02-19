import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ TEMP FRONTEND AUTH (no backend yet)
    localStorage.setItem("loggedIn", "true");

    navigate("/dashboard");
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-slate-900 dark:text-slate-100">

      {/* HEADER */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg text-white">
            <span className="material-symbols-outlined">factory</span>
          </div>
          <div>
            <h1 className="text-lg font-bold">FIIS</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-400">
              Infrastructure Inspection
            </p>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[480px]">

          {/* TITLE */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold">Inspector Portal</h2>
            <p className="text-slate-400 mt-1">
              Authorized Personnel Access Only
            </p>
          </div>

          {/* LOGIN CARD */}
          <div className="login-card-gradient border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-8">

            <form onSubmit={handleLogin} className="space-y-6">

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-bold uppercase mb-2">
                  Email or Employee ID
                </label>
                <input
                  required
                  className="w-full h-14 px-4 rounded-lg bg-white dark:bg-[#192233] border border-slate-300 dark:border-[#324467]"
                  placeholder="EMP-99821"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label className="block text-sm font-bold uppercase mb-2">
                  Security Password
                </label>
                <input
                  required
                  type="password"
                  className="w-full h-14 px-4 rounded-lg bg-white dark:bg-[#192233] border border-slate-300 dark:border-[#324467]"
                  placeholder="••••••••"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
              >
                Access Dashboard
                <span className="material-symbols-outlined">login</span>
              </button>

              {/* REMEMBER */}
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4" />
                <span className="text-sm text-slate-400">
                  Stay logged in on this terminal
                </span>
              </div>

            </form>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full px-6 py-6 text-xs text-slate-500 flex justify-between">
        <span>© 2024 Industrial Infra Group</span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Secure Connect
        </span>
      </footer>
    </div>
  );
}
