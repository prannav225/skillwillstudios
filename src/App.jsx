import SmoothScrollProvider from "./components/SmoothScrollProvider";
import GrainOverlay from "./components/GrainOverlay";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Showreel from "./sections/Showreel";
import FeaturedWork from "./sections/FeaturedWork";
import Services from "./sections/Services";
import About from "./sections/About";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <SmoothScrollProvider>
      {/* Global overlays */}
      <GrainOverlay />
      <CursorGlow />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <Showreel />
        <FeaturedWork />
        <Services />
        <About />
        <Contact />
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
