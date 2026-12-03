import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { WEDDING_CONFIG } from "../data/weddingConfig";

export default function Navbar({ t, lang, onToggleLang }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* Thin golden scroll progress bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>

      <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="container navbar-inner">
          <a href="#hero" className="nav-brand">
            {t.coupleNames}
          </a>

          <nav aria-label={t.nav.navAria}>
            <ul className="nav-links">
              {WEDDING_CONFIG.navSections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="nav-link">
                    {t.nav[sec.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <LanguageSwitcher t={t} lang={lang} onToggle={onToggleLang} />

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria
              }
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label={t.nav.navAria}
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="mobile-drawer-list">
              {WEDDING_CONFIG.navSections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="mobile-drawer-link"
                    onClick={handleLinkClick}
                  >
                    {t.nav[sec.key]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}