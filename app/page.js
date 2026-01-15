import Hero from "./components/Hero";
import About from "./components/About";
import Awards from "./components/Awards";
import LogoMarquee from "./components/LogoMarquee";
import Entrepreneurship from "./components/Entrepreneurship";
import BetopiaCity from "./components/BetopiaCity";
import News from "./components/News";
import BackToTop from "./components/BackToTop";
import OriginStory from "./components/OriginStory";
import Lifestyle from "./components/Lifestyle";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Awards />
      <Lifestyle />
      <OriginStory />
      <LogoMarquee />
      <Entrepreneurship />
      <BetopiaCity />
      <News />
      <BackToTop />
    </>
  );
}
