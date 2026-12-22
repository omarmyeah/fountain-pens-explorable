import { useState } from "react";

import inkColorsData from "../data/inkColors.json";
import nibSizesData from "../data/nibSizes.json";
import Canvas from "./Canvas.tsx";
import WritingSettings from "./WritingSettings";

export default function WritingCanvas() {
  const [color, setColor] = useState<string>("oklch(0.18 0.005 260)");
  const [nibSize, setNibSize] = useState<number>(0.2);

  return (
    <div className="w-3/4 grid grid-cols-2 gap-6">
      <div className="col-span-1 flex flex-col justify-center items-center min-w-0">
        <div className="text-center break-words">
          <h1 className="text-3xl">Try a fountain pen yourself!</h1>
          <p className="text-wrap">Just select an ink and a nib size and draw on the paper on the right.</p>
        </div>
        <WritingSettings
          inkColorsData={inkColorsData.data}
          nibSizesData={nibSizesData.data}
          setNibSize={setNibSize}
          setColor={setColor}
        />
      </div>
      <div className="col-span-1 flex flex-col justify-center items-center">
        <Canvas strokeStyle={color} lineWidthMm={nibSize} />
      </div>
    </div>
  );
}
