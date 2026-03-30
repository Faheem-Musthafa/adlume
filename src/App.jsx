import { useEffect, useMemo } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Blog from "./components/Blog";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import useActiveSection from "./hooks/useActiveSection";
import ServiceWorks from "./pages/ServiceWorks";
import { useCmsSite } from "./context/useCmsSite";
import Admin from "./pages/Admin";
import Feedback from "./pages/Feedback";

function upsertMeta(selector, attributes) {
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    document.head.appendChild(tag);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });
}

function upsertLink(selector, attributes) {
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("link");
    document.head.appendChild(tag);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });
}

function Home() {
  const { content } = useCmsSite();
  const showBlogSection = content.blog.enabled;
  const navItems = useMemo(
    () => [
      { id: "hero", label: "Home" },
      { id: "about", label: "About" },
      { id: "services", label: "Services" },
      { id: "portfolio", label: "Portfolio" },
      ...(showBlogSection ? [{ id: "blog", label: "Blog" }] : []),
      { id: "testimonials", label: "Testimonials" },
      { id: "contact", label: "Contact" },
    ],
    [showBlogSection],
  );
  const sections = useMemo(() => navItems.map(({ id }) => id), [navItems]);
  const activeSection = useActiveSection(sections);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        navItems={navItems}
        brandLabel={content.footer.brand}
        philosophyText={content.about.heading}
        socialLinks={content.footer.socialLinks}
        contactEmail={content.leadForm.contactEmail}
        contactPhone={content.leadForm.contactPhone}
      />

      <main style={{ flex: 1, width: "100%" }}>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        {showBlogSection && <Blog />}
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default function App() {
  const location = useLocation();
  const { content } = useCmsSite();
  const isAdminRoute = location.pathname === "/admin" || location.pathname === "/feedback";

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Immediately jump to top on every route change
    lenis.scrollTo(0, { immediate: true });

    let frameId = 0;

    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [location.pathname]);

  useEffect(() => {
    const siteSettings = content.siteSettings;

    document.title = siteSettings.siteTitle;

    upsertMeta('meta[name="title"]', {
      name: "title",
      content: siteSettings.siteTitle,
    });
    upsertMeta('meta[name="description"]', {
      name: "description",
      content: siteSettings.siteDescription,
    });
    upsertMeta('meta[name="keywords"]', {
      name: "keywords",
      content: siteSettings.siteKeywords,
    });
    upsertMeta('meta[name="author"]', {
      name: "author",
      content: siteSettings.siteAuthor,
    });
    upsertMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: siteSettings.siteUrl,
    });
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: siteSettings.siteTitle,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: siteSettings.siteDescription,
    });
    upsertMeta('meta[property="twitter:card"]', {
      property: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[property="twitter:url"]', {
      property: "twitter:url",
      content: siteSettings.siteUrl,
    });
    upsertMeta('meta[property="twitter:title"]', {
      property: "twitter:title",
      content: siteSettings.siteTitle,
    });
    upsertMeta('meta[property="twitter:description"]', {
      property: "twitter:description",
      content: siteSettings.siteDescription,
    });
    upsertLink('link[rel="canonical"]', {
      rel: "canonical",
      href: siteSettings.siteUrl,
    });
  }, [content.siteSettings]);

  return (
    <>
      {!isAdminRoute && <ScrollProgress />}
      {!isAdminRoute && <ScrollToTop />}

      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#050505" }}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/services/:id" element={<ServiceWorks />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </div>
    </>
  );
}
