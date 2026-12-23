import lamyImage from "../assets/lamy-safari-tip.png";

export default function Hero() {
  return (
    <div className="overflow-hidden relative display z-2 h-[75vh] w-full flex flex-row items-center justify-end mb-5">
      <img
        src={lamyImage}
        alt="A picture of lamy safari fountain pen"
        className="absolute z-2 bottom-0 right-0"
      />
      <div id="stars"></div>
      <h1 className="text-base-content md:text-9xl ml-10 z-3 sm:text-xl">Explore the world of fountain pens.</h1>
    </div>
  );
}
