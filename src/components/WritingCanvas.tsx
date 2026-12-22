import {useState} from "react";
import Canvas from "./Canvas.tsx";

import WritingSettings from "./WritingSettings";

import inkColorsData from "../data/inkColors.json"
import nibSizesData from "../data/nibSizes.json"


/*in the format
uhh

{
  onClick
  data:
}

so if we think abt what we're doing its rendering 2 dropdowns for the thing based on a title, options and
onclick.
so pass in the data and onClick
 */

interface ContainsName {
    name: string
}

export interface InkColorsDataItem extends ContainsName {
    strokeStyle: string;
}

export interface NibSizesDataItem extends ContainsName {
    lineWidth: number;
}

export interface DataItem {
    item: NibSizesDataItem | InkColorsDataItem;
}

export default function WritingCanvas() {
  const [color, setColor] = useState<string>("white");
  const [nibSize, setNibSize] = useState<number>(.2);

  const writingSettingsData = [
    {
      onClick: (item: InkColorsDataItem) => setColor(item.),
      data: inkColorsData.data
    }
  ]

  return (
      <div className="w-3/4 grid grid-cols-3">
        <div className="col-span-1">
          <h1 className="text-5xl">Try a fountain pen yourself!</h1>
          <WritingSettings data={writingSettingsData} />
        </div>
        <div className="col-span-2 flex flex-col justify-center items-center">
          <Canvas strokeStyle={color} lineWidthMm={nibSize} />
        </div>
      </div>
  )
}
