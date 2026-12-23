import Anatomy from "./components/Anatomy.tsx";
import CostSlider from "./components/CostSlider.tsx";
import Hero from "./components/Hero";
import InfoCard from "./components/InfoCard.tsx";
import PageContainer from "./components/PageContainer";
import Quiz from "./components/Quiz.tsx";
import WritingCanvas from "./components/WritingCanvas.tsx";

export default function App() {
  return (
    <>
      <Hero />
      <PageContainer>
        <InfoCard />
        <CostSlider />
        <WritingCanvas />
        <Quiz />
        <Anatomy />
        <h1 className="text-9xl">That's all, Thank you!</h1>
      </PageContainer>
    </>
  );
}
