const dots = [
    {
        "name": "Ink Flow Channel",
        "description": "Inserted into the feed, creates the tiny channel for ink flow.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Nib",
        "description": "The metal tip that touches the paper; exit point of ink.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Feed",
        "description": "Slender, often hidden component beneath the nib. Usually made of hard rubber or plastic. Has channels and fins that regulate the flow of ink to the nib.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Grip section",
        "description": "Where the penman holds the pen. This section is ergonomic on some pens like the one shown (lamy safari)",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Barrel / Body",
        "description": "Long tube; hides and protects the converter / cartridge (where the ink is stored) though can include a transparent window to see the ink lvl.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Cap",
        "description": "Prevents nib from drying by sitting on top of it and cutting off its air supply.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Converter Body",
        "description": "Clear section of converter that holds the ink.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Piston rod",
        "description": "The black stick that goes inside the converter that moves up and down.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Knob",
        "description": "The knob you turn to move the piston rod up and down.",
        "left": 22,
        "top": 48,
    },
    {
        "name": "Metal Collar",
        "description": "The tiny sleeve that holds the converter together.",
        "left": 22,
        "top": 48,
    },
]

export default function Anatomy() {
  return (
    <div className="">
      <img src="../assets/anatomy.jpg" alt="Fountain pen anatomy diagram" />

        {dots.map(dot => (
            <div className="tooltip relative" data-tip={`${dot.name}: ${dot.description}`}>
                <div aria-label="status" className="status status-primary"></div>
            </div>
        ))}
    </div>
  );
}
