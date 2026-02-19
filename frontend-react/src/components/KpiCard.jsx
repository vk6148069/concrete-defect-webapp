export default function KpiCard({ title, value }) {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 shadow-sm">
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}
