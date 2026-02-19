import { useRef, useEffect } from "react";

export default function Canvas({ image, detections }) {
  const canvasRef = useRef();

  useEffect(() => {
    if (!image) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      detections.forEach(d => {
        const [x1, y1, x2, y2] = d.bbox[0];
        ctx.strokeStyle = "red";
        ctx.lineWidth = 3;
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
        ctx.fillText(
          `${d.class} ${(d.confidence * 100).toFixed(1)}%`,
          x1,
          y1 - 5
        );
      });
    };

    img.src = image;
  }, [image, detections]);

  return <canvas ref={canvasRef}></canvas>;
}
