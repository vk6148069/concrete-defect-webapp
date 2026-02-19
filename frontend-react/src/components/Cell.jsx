export default function Cell({
  preview,
  status,
  defects,
  onAnalyze,
}) {
  return (
    <div className="cell">
      {/* IMAGE */}
      <div className="cell-left">
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="cell-image"
          />
        )}
      </div>

      {/* RIGHT PANEL */}
      <div className="cell-right">
        <div>
          <div className="cell-status">
            Status: {status}
          </div>

          {defects.length > 0 && (
            <div className="defects">
              <strong>Detected Defects</strong>
              <ul>
                {defects.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <button className="analyze-btn" onClick={onAnalyze}>
          Analyze
        </button>
      </div>
    </div>
  );
}
