import { useState } from "react";

export default function CostSlider() {
    const [sliderValue, setSliderValue] = useState(0);

    return (
        <div className="w-full max-w-xs">
            <h1 className="text-5xl">Price slider</h1>
            <h2></h2>
            <input
                type="range"
                min={0}
                max="100"
                value={sliderValue}
                className="range" step="25"
                onChange={e => {setSliderValue(Number(e.target.value))}}
            />
            <div className="flex justify-between px-2.5 mt-2 text-xs">
                <span>|</span>
                <span>|</span>
                <span>|</span>
                <span>|</span>
                <span>|</span>
            </div>
            <div className="flex justify-between px-2.5 mt-2 text-xs">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
            </div>
        </div>
    );
}