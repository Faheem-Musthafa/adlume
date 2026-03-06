import Sidebar      from "./components/Sidebar";
import Hero         from "./components/Hero";
import About        from "./components/About";
import Services     from "./components/Services";
import Portfolio    from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Contact      from "./components/Contact";
import Footer       from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Preloader    from "./components/Preloader";
import ScrollToTop  from "./components/ScrollToTop";
import useActiveSection from "./hooks/useActiveSection";
import useWindowWidth from "./hooks/useWindowWidth";

const SECTIONS = ["hero", "about", "services", "portfolio", "testimonials", "contact"];

export default function App() {
  const activeSection = useActiveSection(SECTIONS);
  const width = useWindowWidth();
  const isMobile = width < 768;

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <ScrollToTop />
      
      <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#F8F6F1" }}>
        <Sidebar activeSection={activeSection} />

        <main style={{ marginLeft: isMobile ? 0 : "220px", flex: 1, minWidth: 0, paddingTop: isMobile ? "56px" : 0 }}>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Testimonials />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}