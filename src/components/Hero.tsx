import lamyImage from "../assets/lamy-safari-tip.png"

export default function Hero() {
    //h-1/2 w-screen
    return (
        <div className="display z-2 h-[75vh] w-screen flex flex-row items-center justify-end mb-5">
            <img src={lamyImage} alt="A picture of lamy safari fountain pen" className="absolute z-3 bottom-0 right-0" />
            <div id="stars"></div>
            <h1 className="text-base-content text-9xl ml-10">
                Explore the world of fountain pens.
            </h1>
        </div>
    );
}