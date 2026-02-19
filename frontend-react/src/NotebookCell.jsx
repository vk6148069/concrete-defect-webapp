import { useState } from "react";
import { api } from "./api";

function NotebookCell() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("Idle");
  const [defects, setDefects] = useState([]);

  const analyze = async () => {
    if (!file) return;

    setStatus("Running");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/predict", formData);
      setDefects(res.data.defects);
      setStatus("Done");
    } catch {
      setStatus("Error");
    }
  };

  return (
    <div style={styles.cell}>
      <div style={styles.header}>
        <strong>Status:</strong> {status}
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button style={styles.runBtn} onClick={analyze}>
        Analyze
      </button>

      {defects.length > 0 && (
        <ul>
          {defects.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  cell: {
    background: "#1e1e1e",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
    border: "1px solid #333",
  },
  header: {
    marginBottom: "10px",
    opacity: 0.8,
  },
  runBtn: {
    marginTop: "10px",
    padding: "6px 14px",
    background: "#ff6a00",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default NotebookCell;
