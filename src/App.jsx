import { useEffect, useRef } from "react";
import TopBar from "./components/TopBar.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import FeatureCards from "./components/FeatureCards.jsx";
import WhoWeAre from "./components/WhoWeAre.jsx";
import Departments from "./components/Departments.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Doctors from "./components/Doctors.jsx";
import Gallery from "./components/Gallery.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const headerRef = useRef(null);

  /* Publish two heights the layout depends on:
     --header-h  so the hero can fill exactly the rest of the viewport
     --topbar-h  the header sticks at minus this, so the utility strip slides
                 away and the nav alone pins to the top
     Measured rather than hardcoded: the top bar drops out below `lg` (making
     its height 0), and both shift again once the webfonts land. */
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const apply = () => {
      const topBar = el.querySelector("[data-topbar]");
      const style = document.documentElement.style;
      style.setProperty("--header-h", `${el.offsetHeight}px`);
      style.setProperty("--topbar-h", `${topBar?.offsetHeight ?? 0}px`);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* sticky lives here, not on the <nav>: a sticky element is confined to
          its parent's box, so a nav pinned inside a 147px header would scroll
          straight out of view with it */}
      <header
        ref={headerRef}
        className="sticky top-[calc(-1*var(--topbar-h,0px))] z-50"
      >
        <TopBar />
        <Navbar />
      </header>

      {/* Section order follows the nav: Home → Services → About Us → Doctors →
          Departments → Others. WhyChooseUs has no nav link, so it sits between
          the two card grids to keep the mint-panel / card-grid rhythm going. */}
      <main>
        <Hero />
        <FeatureCards />
        <WhoWeAre />
        <Doctors />
        <WhyChooseUs />
        <Departments />
        <Gallery />
      </main>

      <Footer />
    </>
  );
}
