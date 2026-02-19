export default function PlantLayout() {
  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-800">
      <div className="p-4 border-b border-slate-800 flex justify-between">
        <h3 className="text-sm font-bold uppercase text-slate-400">
          Plant Layout
        </h3>
        <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full">
          LIVE
        </span>
      </div>

      <div className="h-48 bg-slate-900 relative">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1152d4_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute top-1/2 left-1/3 size-3 bg-primary rounded-full animate-pulse" />
      </div>
    </div>
  );
}
