import { useCallback, useEffect, useRef } from "react";

export default function useCanvas(canvasRef, { color, size, tool }) {
  const drawing = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const contextRef = useRef(null);
  const colorRef = useRef(color);
  const sizeRef = useRef(size);
  const toolRef = useRef(tool);

  const syncBrush = useCallback(() => {
    const context = contextRef.current;

    if (!context) {
      return;
    }

    context.globalCompositeOperation =
      toolRef.current === "erase" ? "destination-out" : "source-over";
    context.strokeStyle =
      toolRef.current === "erase" ? "rgba(0, 0, 0, 1)" : colorRef.current;
    context.lineWidth = sizeRef.current;
    context.lineCap = "round";
    context.lineJoin = "round";
  }, []);

  const getPoint = useCallback(
    (event) => {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();

      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    },
    [canvasRef],
  );

  const startDrawing = useCallback(
    (event) => {
      const canvas = canvasRef.current;

      if (!canvas) {
        return;
      }

      event.preventDefault();
      drawing.current = true;
      lastPos.current = getPoint(event);
      canvas.setPointerCapture?.(event.pointerId);
    },
    [canvasRef, getPoint],
  );

  const draw = useCallback(
    (event) => {
      if (!drawing.current) {
        return;
      }

      event.preventDefault();
      const context = contextRef.current;

      if (!context) {
        return;
      }

      const { x, y } = getPoint(event);

      context.beginPath();
      context.moveTo(lastPos.current.x, lastPos.current.y);
      context.lineTo(x, y);
      context.stroke();

      lastPos.current = { x, y };
    },
    [getPoint],
  );

  const stopDrawing = useCallback(
    (event) => {
      if (event?.pointerId !== undefined) {
        canvasRef.current?.releasePointerCapture?.(event.pointerId);
      }

      drawing.current = false;
    },
    [canvasRef],
  );

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const previousSnapshot = document.createElement("canvas");
    previousSnapshot.width = canvas.width;
    previousSnapshot.height = canvas.height;

    const snapshotContext = previousSnapshot.getContext("2d");
    if (snapshotContext && canvas.width > 0 && canvas.height > 0) {
      snapshotContext.drawImage(canvas, 0, 0);
    }

    const ratio = window.devicePixelRatio || 1;
    const width = Math.floor(canvas.clientWidth);
    const height = Math.floor(canvas.clientHeight);

    canvas.width = Math.max(width * ratio, 1);
    canvas.height = Math.max(height * ratio, 1);

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    contextRef.current = context;
    syncBrush();

    if (previousSnapshot.width > 0 && previousSnapshot.height > 0) {
      context.drawImage(previousSnapshot, 0, 0, width, height);
    }
  }, [canvasRef, syncBrush]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const context = contextRef.current;

    if (!canvas || !context) {
      return;
    }

    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();
    syncBrush();
  }, [canvasRef, syncBrush]);

  const downloadCanvas = useCallback(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const link = document.createElement("a");
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    link.href = canvas.toDataURL("image/png");
    link.download = `pizarron-${timestamp}.png`;
    link.click();
  }, [canvasRef]);

  useEffect(() => {
    colorRef.current = color;
    sizeRef.current = size;
    toolRef.current = tool;
    syncBrush();
  }, [color, size, tool, syncBrush]);

  return {
    startDrawing,
    draw,
    stopDrawing,
    resizeCanvas,
    clearCanvas,
    downloadCanvas,
  };
}
