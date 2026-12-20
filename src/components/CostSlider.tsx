import { useState } from "react";
import * as React from "react";
import rawData from "../data/penPrices.json"

interface DataItem {
    USD: number;
    name: string;
    nibSizes: string[];
    cons: string[];
    pros: string[];
}

interface PenDisplayProps {
    data: DataItem[];
    sliderValue: number
}

interface SliderProps {
    prices: number[];
    sliderValue: number;
    setSliderValue: React.Dispatch<React.SetStateAction<number>>;
}

const capitalize = (str: string): string => (
    str.charAt(0).toUpperCase() + str.slice(1)
);

function PenDisplay({data, sliderValue}: PenDisplayProps) {
    const prosCons = [
        "pros",
        "cons",
    ] as const;

    const currentPen: DataItem = data[sliderValue];

    // flex flex-col items-center
    // <div className="flex flex-col gap-2"></div>
    return (
        <div className="hover-3d cursor-pointer w-full">
            {/*the */}
            <div className="flex flex-col flex-1 gap-2 rounded-2xl p-4">
                <h1 className="text-5xl">Price slider</h1>
                <h1>Name: {currentPen.name}</h1>
                <h1>Price: {`$${currentPen.USD}`}</h1>
                <h1>
                    Nib sizes:
                    <div className="min-h-16">
                        <ul className="list-disc list-inside flex flex-col flex-wrap gap-2 h-16">
                            {currentPen.nibSizes.map((size: string, i: number) => (
                                <li key={i}>{size}</li>
                            ))}
                        </ul>
                    </div>
                </h1>

                {/*render 2 headings 1 pro 1 con and for each render the points as <li> in a bullet point (ul) list*/}
                {/*min-h-1/4 that's the one before the flex*/}
                {
                    prosCons.map((item) => (
                        <div className="flex flex-col flex-1">
                            <h1>{`${capitalize(item)}:`}</h1>
                            <ul className="list-disc list-inside min-h-32">
                                {
                                    currentPen[item].map((point: string, i: number) => (
                                        <li key={i}>{point}</li>
                                    ))
                                }
                            </ul>
                        </div>
                    ))
                }
            </div>

            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>
    );
}

function Slider({prices, sliderValue, setSliderValue}: SliderProps) {
    return (
        <input
            type="range"
            min={0}
            max={prices.length - 1}
            value={sliderValue}
            className="range w-full"
            step="1"
            onChange={e => {setSliderValue(Number(e.target.value))}}
        />
    );
}

export default function CostSlider() {
    const [sliderValue, setSliderValue] = useState(1);
    const data: DataItem[] = rawData.data;
    const prices: number[] = data.map((item: DataItem) => (
        item["USD"]
    ))

    // ok so we want the slider to have prices.length options
    // then when it stops on a value data[value]

    // max-w-xs

    return (
        <div className="w-1/2">
            <PenDisplay
                data={data}
                sliderValue={sliderValue}
            />
            <Slider prices={prices} setSliderValue={setSliderValue} sliderValue={sliderValue}/>
            <div className="flex justify-between px-2.5 mt-2 text-xs">
                {
                    prices.map((_: number, i: number) => (
                        <span key={i}>|</span>
                    ))
                }
            </div>
            <div className="flex justify-between px-2.5 mt-2 text-xs">
                {
                    prices.map((cost: number, i: number) => (
                        <span key={i}>{`$${cost}`}</span>
                    ))
                }
            </div>
        </div>
    );
}