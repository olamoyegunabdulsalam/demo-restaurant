import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SignatureDishes from "./components/SignatureDishes";
import Menu from "./components/Menu";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Experience from "./components/Experience";
import Location from "./components/Location";
import Reservation from "./components/Reservation";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import MobileStickyBar from "./components/MobileStickyBar";

export default function App() {
  return (
    <div className="bg-cream-50">
      <Navbar />
      <main>
        <Hero />
        <SignatureDishes />
        <Menu />
        <Story />
        <Gallery />
        <Experience />
        <Location />
        <Reservation />
        <CTA />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
