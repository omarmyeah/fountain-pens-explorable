import { useRef, useEffect, useState, type RefObject } from "react";
import type { MouseEvent } from "react";

interface CanvasProps {
  strokeStyle: string;
  lineWidthMm: number;
  canvasRef: RefObject<HTMLCanvasElement | null>;
}

export default function Canvas({ strokeStyle, lineWidthMm, canvasRef }: CanvasProps) {
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const [mouseDown, setMouseDown] = useState<boolean>(false);

  useEffect(() => {
    // safety check if it's still null
    if (!canvasRef || !canvasRef.current) return;

    ctxRef.current = canvasRef.current.getContext("2d");
  }, []);

  const mmToPx = (mm: number): number => (mm * 96) / 25.4;

  const handleMouseMove = (event: MouseEvent<HTMLCanvasElement>) => {
    // now the REALLY hard part, let the user draw.
    // use offsetX and offsetY

    if (!mouseDown) return;

    const ctx = ctxRef.current;
    if (!ctx) return;

    console.log("Mouse was down");

    const { offsetX, offsetY } = event.nativeEvent;

    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const handleMouseDown = (event: MouseEvent<HTMLCanvasElement>) => {
    setMouseDown(true);

    // context info
    const ctx = ctxRef.current;
    if (!ctx) return;

    const { offsetX, offsetY } = event.nativeEvent;

    // start the path here cuz it starts when the mouse is down
    ctx.beginPath();

    // style details
    ctx.lineCap = "round";
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = mmToPx(lineWidthMm);

    // start-point adn end-point same coords to basically draw a pixel
    ctx.moveTo(offsetX, offsetY);
    ctx.lineTo(offsetX + 0.1, offsetY + 0.1);
  };

  const handleMouseUp = (event: MouseEvent<HTMLCanvasElement>) => {
    setMouseDown(false);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLCanvasElement>) => {
    setMouseDown(false);
  };

  return (
    <canvas
      className="border-white border-2 bg-white"
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      width={600}
      height={600}
    >
      Sorry, your browser does not support the canvas element.
    </canvas>
  );
}
