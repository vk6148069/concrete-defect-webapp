import { useState } from "react";

export default function VideoCell({ onDelete }) {
  const [video, setVideo] = useState(null);
  const [status, setStatus] = useState("IDLE");

  const analyze = () => {
    setStatus("RUNNING");

    setTimeout(() => {
      setStatus("DONE");
    }, 3000); // Placeholder for real backend
  };

  return (
    <div style={styles.cell}>
      <div style={styles.header}>
        <span>Status: {status}</span>
        <button onClick={onDelete}>🗑️</button>
      </div>

      {video && <video src={video} controls width="100%" />}

      <input
        type="file"
        accept="video/*"
        onChange={(e) =>
          setVideo(URL.createObjectURL(e.target.files[0]))
        }
      />

      <button onClick={analyze}>Analyze Video</button>
    </div>
  );
}

const styles = {
  cell: {
    background: "#1e1e1e",
    padding: "20px",
    borderRadius: "14px",
    marginBottom: "20px",
    color: "white",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
};
