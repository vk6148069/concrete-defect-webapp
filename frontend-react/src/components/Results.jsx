export default function Results({ defects }) {
  return (
    <div className="results">
      <h3>Detected Defects</h3>

      {defects.length > 0 ? (
        <ul>
          {defects.map((d, i) => (
            <li key={i}>{d.replaceAll("_", " ")}</li>
          ))}
        </ul>
      ) : (
        <p className="empty">No defects detected</p>
      )}
    </div>
  );
}
