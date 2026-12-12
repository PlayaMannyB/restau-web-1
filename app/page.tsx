import About from "@/components/About";
import { BranchProvider } from "@/components/BranchContext";
import DarkCanvasAtmosphere from "@/components/DarkCanvasAtmosphere";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MapDynamic from "@/components/MapDynamic";
import Menu from "@/components/Menu";
import Reservation from "@/components/Reservation";

export default function Home() {
  return (
    <BranchProvider>
      <main className="w-full min-h-screen bg-black-heavy overflow-x-hidden">
        <Header />
        <div className="relative w-full bg-gradient-to-b from-black-heavy via-black to-black-heavy overflow-hidden">
          <DarkCanvasAtmosphere />
          <Hero />
          <Menu />
        </div>
        <Reservation />
        <About />
        <MapDynamic />
        <Footer />
      </main>
    </BranchProvider>
  );
}
