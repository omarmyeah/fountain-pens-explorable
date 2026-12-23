import anatomyImg from "../assets/anatomy.jpg";

const dots = [
  {
    name: "Ink Flow Channel",
    description: "Inserted into the feed, creates the tiny channel for ink flow.",
    left: 13,
    top: 60,
  },
  {
    name: "Nib",
    description: "The metal tip that touches the paper; exit point of ink.",
    left: 20,
    top: 30,
  },
  {
    name: "Feed",
    description:
      "Slender, often hidden component beneath the nib. Usually made of hard rubber or plastic. Has channels and fins that regulate the flow of ink to the nib.",
    left: 19,
    top: 60,
  },
  {
    name: "Grip section",
    description:
      "Where the penman holds the pen. This section is ergonomic on some pens like the one shown (lamy safari)",
    left: 27,
    top: 50,
  },
  {
    name: "Barrel / Body",
    description:
      "Long tube; hides and protects the converter / cartridge (where the ink is stored) though can include a transparent window to see the ink lvl.",
    left: 40,
    top: 50,
  },
  {
    name: "Cap",
    description: "Prevents nib from drying by sitting on top of it and cutting off its air supply.",
    left: 53,
    top: 50,
  },
  {
    name: "Converter Body",
    description: "Clear section of converter that holds the ink.",
    left: 68,
    top: 50,
  },
  {
    name: "Piston rod",
    description: "The black stick that goes inside the converter that moves up and down.",
    left: 76,
    top: 50,
  },
  {
    name: "Knob",
    description: "The knob you turn to move the piston rod up and down.",
    left: 82,
    top: 50,
  },
  {
    name: "Metal Collar",
    description: "The tiny sleeve that holds the converter together.",
    left: 89,
    top: 63,
  },
];

export default function Anatomy() {
  return (
    <div className="">
      <div className="my-3 flex flex-col items-center">
        <h1 className="text-9xl text-center">Anatomy of a fountain pen!</h1>
        <p>Hover over the dots in the image for a brief explanation of each part.</p>
      </div>
      <div className="inline-block relative">
        <img
          src={anatomyImg}
          alt="Fountain pen anatomy diagram"
          className="block p-10 max-w-80vw"
        />
        {dots.map((dot, i) => (
          <div
            key={i}
            style={{ left: dot.left + "%", top: dot.top + "%" }}
            className={`tooltip absolute z-2 ${dot.left > 75 && "tooltip-left"}`}
            data-tip={`${dot.name}: ${dot.description}`}
          >
            <div aria-label="status" className="status status-info"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
