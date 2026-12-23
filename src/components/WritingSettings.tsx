import type { Dispatch, SetStateAction, ReactNode } from "react";

interface ChildrenParams {
  children: ReactNode;
}

interface DropDownParams extends ChildrenParams {
  name: string;
}

interface ContainsName {
  name: string;
}

export interface InkColorsDataItem extends ContainsName {
  strokeStyle: string;
}

export interface NibSizesDataItem extends ContainsName {
  lineWidth: number;
}

interface WritingSettingsProps {
  nibSizesData: NibSizesDataItem[];
  inkColorsData: InkColorsDataItem[];
  setNibSize: Dispatch<SetStateAction<number>>;
  setColor: Dispatch<SetStateAction<string>>;
}

export default function WritingSettings({
  inkColorsData,
  nibSizesData,
  setNibSize,
  setColor,
}: WritingSettingsProps) {
  return (
    <div>
      <DropDown name="Ink ▼">
        {inkColorsData.map((item, i: number) => (
          <li key={i}>
            <button
              onClick={(e) => {
                setColor(item.strokeStyle);
                e.currentTarget.blur();
              }}
            >
              {item.name}
            </button>
          </li>
        ))}
      </DropDown>
      <DropDown name="Nib size ▼">
        {nibSizesData.map((item, i: number) => (
          <li key={i}>
            <button
              onClick={(e) => {
                setNibSize(item.lineWidth);
                e.currentTarget.blur();
              }}
            >
              {item.name}
            </button>
          </li>
        ))}
      </DropDown>
    </div>
  );
}

function DropDown({ children, name }: DropDownParams) {
  return (
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn m-1">
        {name}
      </div>
      <ul
        tabIndex={-1}
        className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
      >
        {children}
      </ul>
    </div>
  );
}
