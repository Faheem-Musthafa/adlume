import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useWindowWidth from "../hooks/useWindowWidth";
import { FaInstagram, FaLinkedinIn, FaXTwitter, FaFacebookF } from "react-icons/fa6";

const SYNE = { fontFamily: "'Syne', sans-serif" };
const DEFAULT_NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

const getSocialIcon = (iconName) => {
  const icons = {
    instagram: FaInstagram,
    x: FaXTwitter,
    facebook: FaFacebookF,
    linkedin: FaLinkedinIn,
  };
  return icons[iconName?.toLowerCase()] || null;
};

export default function Navbar({
  activeSection,
  navItems = DEFAULT_NAV_ITEMS,
  brandLabel = "ADLUME",
  philosophyText = "Digital experiences that leave a profound mark.",
  socialLinks = [],
  contactEmail = "hello@adlume.io",
  contactPhone = "+1 (555) 000-0000",
}) {
  const isMobile = useWindowWidth() < 860;
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleSocialLinks = socialLinks.slice(0, 4);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isMobile ? "24px" : "40px 8vw",
          mixBlendMode: menuOpen ? "normal" : "difference",
          color: "#f8f8f8",
          transition: "mix-blend-mode 0.5s ease"
        }}
      >
        {/* Logo */}
        <div 
          style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", zIndex: 101 }} 
          onClick={() => {
             setMenuOpen(false);
             document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span style={{ ...SYNE, fontWeight: 800, fontSize: "20px", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            {brandLabel}
          </span>
        </div>

        {/* Global Nav Toggles */}
        <div style={{ display: "flex", alignItems: "center", gap: "40px", zIndex: 101 }}>
           {!isMobile && (
             <span 
                onClick={() => {
                  setMenuOpen(false);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{ ...SYNE, fontWeight: 600, fontSize: "14px", letterSpacing: "0.05em", textTransform: "uppercase", cursor: "pointer", borderBottom: '1px solid transparent', transition: 'border-color 0.3s' }}
                onMouseEnter={e => e.target.style.borderBottom = '1px solid white'}
                onMouseLeave={e => e.target.style.borderBottom = '1px solid transparent'}
             >
                Start a Project
             </span>
           )}
           <button
             onClick={() => setMenuOpen(!menuOpen)}
             style={{
               background: "transparent",
               border: "none",
               cursor: "pointer",
               display: "flex",
               alignItems: "center",
               gap: "16px",
               color: "inherit"
             }}
           >
             {!isMobile && <span style={{ ...SYNE, fontWeight: 600, fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{menuOpen ? "Close" : "Menu"}</span>}
             <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <motion.div animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }} transition={{ duration: 0.4, ease: "anticipate" }} style={{ width: "32px", height: "2px", backgroundColor: "currentColor" }} />
                <motion.div animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }} transition={{ duration: 0.4, ease: "anticipate" }} style={{ width: "32px", height: "2px", backgroundColor: "currentColor" }} />
             </div>
           </button>
        </div>
      </motion.nav>

      {/* Modern Fullscreen Reveal Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "100vh" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.8, ease: [0.85, 0, 0.15, 1] }} // Heavy brutalist easing
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              backgroundColor: "#050505", // Dark void
              zIndex: 99,
              overflow: "hidden",
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
            }}
          >
            {/* Left/Middle Column: Navigation Links */}
            <div style={{ flex: 1.5, display: "flex", flexDirection: "column", justifyContent: "center", padding: isMobile ? "120px 24px 40px" : "0 8vw" }}>
              
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: isMobile ? "24px" : "16px" }}>
                {navItems.map(({ id, label }, index) => {
                  const isActive = activeSection === id;
                  return (
                    <div key={id} style={{ overflow: "hidden" }}>
                        <motion.li 
                          initial={{ y: "100%", opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: "-100%", opacity: 0 }}
                          transition={{ duration: 0.6, delay: 0.4 + (index * 0.05), ease: [0.22, 1, 0.36, 1] }}
                        >
                          <a
                            href={`#${id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              const el = document.getElementById(id);
                              if (el) {
                                  setMenuOpen(false);
                                  setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 800);
                              }
                            }}
                            style={{
                              ...SYNE,
                              fontSize: isMobile ? "14vw" : "7vw",
                              fontWeight: 800,
                              color: isActive ? "#00E676" : "#f8f8f8",
                              textDecoration: "none",
                              textTransform: "uppercase",
                              lineHeight: 0.85,
                              letterSpacing: "-0.02em",
                              display: "inline-block",
                              transition: "color 0.3s ease, transform 0.3s ease",
                            }}
                            aria-current={isActive ? "page" : undefined}
                            onMouseEnter={e => {
                               e.target.style.color = "#00E676";
                               e.target.style.transform = "translateX(20px)";
                            }}
                            onMouseLeave={e => {
                               e.target.style.color = isActive ? "#00E676" : "#f8f8f8";
                               e.target.style.transform = "translateX(0px)";
                            }}
                          >
                            {label}
                          </a>
                        </motion.li>
                    </div>
                  );
                })}
              </ul>

            </div>
            
            {/* Right Column: Information */}
            {!isMobile && (
               <div style={{ flex: 1, backgroundColor: "#111111", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 8vw", borderLeft: "1px solid rgba(255,255,255,0.05)" }}>
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                     <p style={{ ...SYNE, fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#888888", marginBottom: "32px" }}>
                       Our Philosophy
                     </p>
                     <h3 style={{ ...SYNE, fontSize: "40px", fontStyle: "italic", fontWeight: 400, color: "#f8f8f8", lineHeight: 1.2, marginBottom: "64px" }}>
                       {philosophyText}
                     </h3>
                     
                     <div style={{ display: "flex", gap: "60px" }}>
                       <div>
                         <p style={{ ...SYNE, fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#888888", marginBottom: "16px" }}>Socials</p>
                         <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", gap: "16px", alignItems: "center" }}>
                            {visibleSocialLinks.map(({ label, href, icon }) => {
                              const IconComponent = getSocialIcon(icon);
                              return (
                                <li key={label}>
                                  <a
                                    href={href}
                                    style={{ 
                                      color: "#f8f8f8", 
                                      textDecoration: "none",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      transition: "color 0.3s ease",
                                    }}
                                    target={href.startsWith("#") ? undefined : "_blank"}
                                    rel={href.startsWith("#") ? undefined : "noreferrer"}
                                    onMouseEnter={(e) => e.currentTarget.style.color = "#00E676"}
                                    onMouseLeave={(e) => e.currentTarget.style.color = "#f8f8f8"}
                                  >
                                    {IconComponent ? <IconComponent size={20} /> : label}
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                       </div>
                       <div>
                         <p style={{ ...SYNE, fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#888888", marginBottom: "16px" }}>Contact</p>
                         <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px", ...SYNE, fontSize: "15px", color: "#f8f8f8" }}>
                           <li>{contactEmail}</li>
                           <li>{contactPhone}</li>
                         </ul>
                       </div>
                     </div>
                  </motion.div>
               </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
