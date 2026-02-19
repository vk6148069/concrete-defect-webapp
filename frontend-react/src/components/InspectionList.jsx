export default function InspectionList() {
  const inspections = [
    "HVAC System B-12 Internal",
    "High Voltage Panel #04",
    "Cooling Tower Water Line",
    "Main Conveyor Belt X-200",
  ];

  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-800 overflow-hidden">
      <div className="p-6 border-b border-slate-800 flex justify-between">
        <h3 className="text-lg font-bold">Recent Inspections</h3>
        <span className="text-primary text-sm font-semibold cursor-pointer">
          View All
        </span>
      </div>

      {inspections.map((item, i) => (
        <div
          key={i}
          className="p-6 border-b border-slate-800 last:border-none"
        >
          <p className="font-semibold">{item}</p>
          <p className="text-sm text-slate-400">Submitted</p>
        </div>
      ))}
    </div>
  );
}
