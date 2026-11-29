import Seo from '../components/Seo';
import HomeHero from '../components/home/HomeHero';
import ServicesGlass from '../components/home/ServicesGlass';
import ProcessTabs from '../components/home/ProcessTabs';
import AboutGlass from '../components/home/AboutGlass';
import FinalCtaGlass from '../components/home/FinalCtaGlass';

export default function Home() {
  return (
    <>
      <Seo
        title="Dispenso Digital | E-Commerce, Import, Export, Logistics & Web Development"
        description="Dispenso Digital offers e-commerce solutions, import and export services, logistics and shipping, buyer and sourcing support, and web development."
        path="/"
      />
      <HomeHero />
      <ServicesGlass />
      <ProcessTabs />
      <AboutGlass />
      <FinalCtaGlass />
    </>
  );
}
