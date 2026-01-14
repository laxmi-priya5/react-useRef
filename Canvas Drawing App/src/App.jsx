import { useRef, useEffect, useState } from "react";
import "./App.css";



function App() {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const colorRef = useRef("black");
  const sizeRef = useRef(2);

  const [color, setColor] = useState("black");
  const [size, setSize] = useState(2);

  //clear canvas
  const clearCanvas = () => {
  const canvas = canvasRef.current;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // optional: redraw background
  ctx.fillStyle = "#f0f0f0";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 600;
    canvas.height = 400;

    ctx.fillStyle = "#f0f0f0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const startDrawing = (e) => {
      isDrawingRef.current = true;
      ctx.beginPath();
      ctx.moveTo(e.offsetX, e.offsetY);
    };

    const draw = (e) => {
      if (!isDrawingRef.current) return;

      ctx.strokeStyle = colorRef.current;
      ctx.lineWidth = sizeRef.current;

      ctx.lineTo(e.offsetX, e.offsetY);
      ctx.stroke();
    };

    const stopDrawing = () => {
      isDrawingRef.current = false;
      ctx.closePath();
    };

    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseleave", stopDrawing);

    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mouseleave", stopDrawing);
    };
  }, []);

  // update refs when state changes
  useEffect(() => {
    colorRef.current = color;
  }, [color]);

  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <canvas ref={canvasRef} style={{ border: "1px solid black" }} />
      </div>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <label>
          Color:
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </label>

        <label style={{ marginLeft: "20px" }}>
          Size:
          <input
            type="range"
            min="1"
            max="20"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
        </label>
        <button
          onClick={clearCanvas}
          style={{ marginTop: "15px", padding: "8px 16px" }}
        >
          Clear
        </button>

      </div>
    </>
  );
}

export default App;
