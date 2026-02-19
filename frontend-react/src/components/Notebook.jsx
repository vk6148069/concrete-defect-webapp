import { useState } from "react";
//import { analyzeImage } from "../api";

function prettify(label) {
  return label
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Notebook() {
  const [cells, setCells] = useState([
    { id: 1, file: null, preview: null, status: "Idle", defects: [] },
  ]);

  const addCell = () => {
    setCells([
      ...cells,
      {
        id: Date.now(),
        file: null,
        preview: null,
        status: "Idle",
        defects: [],
      },
    ]);
  };

  const updateCell = (id, updates) => {
    setCells(cells.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const analyze = async (cell) => {
    if (!cell.file) return;

    updateCell(cell.id, { status: "Running" });

    const data = await analyzeImage(cell.file);

    updateCell(cell.id, {
      status: "Done",
      defects: data.defects || [],
    });
  };

  const removeCell = (id) => {
    setCells(cells.filter((c) => c.id !== id));
  };

  return (
    <div className="notebook">
      {cells.map((cell) => (
        <div key={cell.id} className="cell">
          <div className="cell-header">
            <span>Status: {cell.status}</span>
            <button className="delete-btn" onClick={() => removeCell(cell.id)}>
              ✕
            </button>
          </div>

          <div className="cell-body">
            <div className="image-box">
              {cell.preview && <img src={cell.preview} alt="preview" />}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  updateCell(cell.id, {
                    file,
                    preview: URL.createObjectURL(file),
                  });
                }}
              />
            </div>

            <div className="result-box">
              <button className="primary-btn" onClick={() => analyze(cell)}>
                Analyze
              </button>

              {cell.defects.length > 0 && (
                <ul>
                  {cell.defects.map((d, i) => (
                    <li key={i}>{prettify(d)}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ))}

      <button className="primary-btn" onClick={addCell}>
        + New Cell
      </button>
    </div>
  );
}
