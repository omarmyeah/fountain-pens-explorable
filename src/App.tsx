import CostSlider from "./components/CostSlider.tsx";
import Hero from "./components/Hero";
import InfoCard from "./components/InfoCard.tsx";
import Navbar from "./components/Navbar";
import PageContainer from "./components/PageContainer";
import Quiz from "./components/Quiz.tsx";
import WritingCanvas from "./components/WritingCanvas.tsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <PageContainer>
        <InfoCard />
        <CostSlider />
        <WritingCanvas />
        <Quiz />
      </PageContainer>
    </>
  );
}
