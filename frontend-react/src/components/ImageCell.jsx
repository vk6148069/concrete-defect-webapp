import { useState } from "react";
import { api } from "../api";
import DefectList from "./DefectList";

export default function ImageCell() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("Idle");
  const [defects, setDefects] = useState([]);

  const analyze = async () => {
    if (!file) return;

    setStatus("Running");
    const form = new FormData();
    form.append("file", file);

    const res = await api.post("/predict", form);
    setDefects(res.data.defects || []);
    setStatus("Done");
  };

  return (
    <div className="cell">
      <div className="cell-left">
        <div className="image-box">
          {preview ? <img src={preview} /> : "No image"}
        </div>

        <input
          type="file"
          onChange={(e) => {
            const f = e.target.files[0];
            setFile(f);
            setPreview(URL.createObjectURL(f));
          }}
        />

        <button onClick={analyze}>Analyze</button>
        <div className="status">Status: {status}</div>
      </div>

      <div className="cell-right">
        <DefectList defects={defects} />
      </div>
    </div>
  );
}
