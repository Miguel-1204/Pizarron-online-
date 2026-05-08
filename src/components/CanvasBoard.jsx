import { useEffect, useRef } from "react";
import useCanvas from "../hooks/useCanvas";

export default function CanvasBoard({ color, size, tool, clearSignal, saveSignal }) {
  const canvasRef = useRef(null);
  const clearCanvasRef = useRef(null);
  const downloadCanvasRef = useRef(null);
  const {
    startDrawing,
    draw,
    stopDrawing,
    resizeCanvas,
    clearCanvas,
    downloadCanvas,
  } = useCanvas(canvasRef, { color, size, tool });

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    const canvas = canvasRef.current;
    const resizeObserver =
      canvas && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resizeCanvas();
          })
        : null;

    if (canvas && resizeObserver) {
      resizeObserver.observe(canvas);
    }

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      resizeObserver?.disconnect();
    };
  }, [resizeCanvas]);

  useEffect(() => {
    clearCanvasRef.current = clearCanvas;
    downloadCanvasRef.current = downloadCanvas;
  }, [clearCanvas, downloadCanvas]);

  useEffect(() => {
    if (clearSignal > 0) {
      clearCanvasRef.current?.();
    }
  }, [clearSignal]);

  useEffect(() => {
    if (saveSignal > 0) {
      downloadCanvasRef.current?.();
    }
  }, [saveSignal]);

  return (
    <section className="board-panel">
      <div className="canvas-frame">
        <div className="board-panel__meta board-panel__meta--overlay">
          <span className="meta-pill meta-pill--color" title={`Color ${color}`}>
            <span
              className="meta-pill__swatch"
              style={{ backgroundColor: tool === "erase" ? "#e2e8f0" : color }}
            />
          </span>
          <span className="meta-pill" title={`Trazo ${size}px`}>
            {size}px
          </span>
          {tool === "erase" ? (
            <span className="meta-pill" title="Borrador activo">
              {"\u232B"}
            </span>
          ) : null}
        </div>
        <canvas
          ref={canvasRef}
          className="board-canvas"
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={stopDrawing}
          onPointerLeave={stopDrawing}
          onPointerCancel={stopDrawing}
        />
      </div>
    </section>
  );
}
