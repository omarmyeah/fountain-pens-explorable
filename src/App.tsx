import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function App() {
  return (
      <>
        <Navbar />
        <Hero />
          <div className="mx-5 flex flex-row justify-center">
              <div className="hover-3d cursor-pointer">
                  <div className="">
                      <h1 className="text-5xl mb-3">
                          What are fountain pens?
                      </h1>
                      <p>
                          They're a type of pen that rely on capillary action rather than a ball soaked with ink spinning.
                      </p>
                  </div>
              </div>
          </div>
      </>
  );
}