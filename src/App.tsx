import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InfoCard from "./components/InfoCard.tsx";
import PageContainer from "./components/PageContainer";
import CostSlider from "./components/CostSlider.tsx";

export default function App() {
  return (
      <>
        <Navbar />
        <Hero />
        <PageContainer>
            <InfoCard />
            <CostSlider />
        </PageContainer>
      </>
  );
}