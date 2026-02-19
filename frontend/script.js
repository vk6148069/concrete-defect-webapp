async function uploadImage() {
  const input = document.getElementById("imageInput");
  if (!input.files.length) {
    alert("Please select an image");
    return;
  }

  const file = input.files[0];
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://127.0.0.1:8081/predict", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  drawResults(file, data.detections);
}

function drawResults(file, detections) {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");
  const img = new Image();

  img.onload = () => {
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    detections.forEach(d => {
      const [x1, y1, x2, y2] = d.bbox[0];
      const conf = d.confidence;

      let color = "green";
      if (conf >= 0.75) color = "red";
      else if (conf >= 0.4) color = "orange";

      // Draw bounding box
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
      ctx.fillStyle = color;
      ctx.fillText(
        `${d.class} ${(conf * 100).toFixed(1)}%`,
        x1,
        y1 - 5
      );

      // UI list
      const div = document.createElement("div");
      div.className = "defect";
      div.innerHTML = `
        <div class="defect-name">${d.class}</div>
        <div class="bar ${color}" style="width:${conf * 100}%"></div>
        <small>${(conf * 100).toFixed(1)}%</small>
      `;
      resultsDiv.appendChild(div);
    });
  };

  img.src = URL.createObjectURL(file);
}
