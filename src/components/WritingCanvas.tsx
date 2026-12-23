import { useState, useRef } from "react";

import inkColorsData from "../data/inkColors.json";
import nibSizesData from "../data/nibSizes.json";
import Canvas from "./Canvas.tsx";
import WritingSettings from "./WritingSettings";

export default function WritingCanvas() {
  const [color, setColor] = useState<string>("oklch(0.18 0.005 260)");
  const [nibSize, setNibSize] = useState<number>(0.2);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  return (
    <div className="w-3/4 flex flex-col gap-6">
      <div className="flex flex-col justify-center items-center min-w-0">
        <div className="text-center">
          <h1 className="text-3xl">Try a fountain pen yourself!</h1>
          <p className="text-wrap">
            This simulates what it's like to write with a fountain pen. Just select an ink and a nib
            size and draw on the paper using your mouse:
          </p>
          <button
            onClick={() => {
              if (!canvasRef.current) return;
              const context = canvasRef.current.getContext("2d");
              if (!context) return;
              context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            }}
            className="btn btn-primary btn-outline my-3"
          >
            Clear
          </button>
        </div>
        <WritingSettings
          inkColorsData={inkColorsData.data}
          nibSizesData={nibSizesData.data}
          setNibSize={setNibSize}
          setColor={setColor}
        />
      </div>
      <div className="flex flex-col justify-center items-center">
        <Canvas strokeStyle={color} lineWidthMm={nibSize} canvasRef={canvasRef} />
      </div>
    </div>
  );
}
