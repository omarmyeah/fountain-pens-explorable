import CostSlider from "./components/CostSlider.tsx";
import Hero from "./components/Hero";
import InfoCard from "./components/InfoCard.tsx";
import PageContainer from "./components/PageContainer";
import Quiz from "./components/Quiz.tsx";
import WritingCanvas from "./components/WritingCanvas.tsx";
import Anatomy from "./components/Anatomy.tsx";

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
      </PageContainer>
    </>
  );
}
