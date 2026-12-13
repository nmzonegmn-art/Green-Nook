import { useEffect, useRef, useState } from "react";

export default function SignaturePad({ onChange }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const previousPointRef = useRef(null);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(bounds.width * ratio));
      canvas.height = Math.max(1, Math.round(bounds.height * ratio));
      const context = canvas.getContext("2d");
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.lineWidth = 2.5;
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = "#244b3a";
      setHasSignature(false);
      onChange(false);
    };

    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [onChange]);

  const getPoint = (event) => {
    const bounds = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  };

  const startDrawing = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    previousPointRef.current = getPoint(event);
  };

  const draw = (event) => {
    if (!drawingRef.current) return;
    event.preventDefault();
    const point = getPoint(event);
    const previous = previousPointRef.current;
    const context = canvasRef.current.getContext("2d");
    context.beginPath();
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    previousPointRef.current = point;

    if (!hasSignature) {
      setHasSignature(true);
      onChange(true);
    }
  };

  const stopDrawing = () => {
    drawingRef.current = false;
    previousPointRef.current = null;
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    onChange(false);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      <canvas
        ref={canvasRef}
        aria-label="วาดลายเซ็นเพื่อยืนยันรายการทดลอง"
        className="block h-36 w-full touch-none cursor-crosshair"
        onPointerDown={startDrawing}
        onPointerMove={draw}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
        onLostPointerCapture={stopDrawing}
      />
      <div className="flex items-center justify-between border-t border-border/70 px-3 py-2">
        <span className="text-xs text-muted-foreground">
          {hasSignature ? "ลงลายเซ็นแล้ว" : "วาดลายเซ็นในกรอบนี้"}
        </span>
        <button
          type="button"
          onClick={clearSignature}
          disabled={!hasSignature}
          className="text-xs font-medium text-primary underline-offset-4 hover:underline disabled:opacity-40"
        >
          ล้างลายเซ็น
        </button>
      </div>
    </div>
  );
}
