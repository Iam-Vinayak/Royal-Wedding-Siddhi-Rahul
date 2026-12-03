import { useCallback, useEffect, useRef, useState } from "react";
import { translations } from "./data/translations";
import { useScrollAnimation } from "./hooks/useScrollAnimation";
import InvitationOpening from "./components/InvitationOpening";
import RosePetals from "./components/RosePetals";
import LanguageSwitcher from "./components/LanguageSwitcher";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OurStory from "./components/OurStory";
import WeddingEvents from "./components/WeddingEvents";
import Countdown from "./components/Countdown";
import Gallery from "./components/Gallery";
import Venue from "./components/Venue";
import RSVP from "./components/RSVP";
import MusicPlayer from "./components/MusicPlayer";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";

const LANG_STORAGE_KEY = "royal_wedding_lang";

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });

  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const mainRef = useRef(null);
  const musicRef = useRef(null);

  const t = translations[lang];

  // Sync HTML lang attribute & persist choice without page reload or audio interruption
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [lang]);

  // Lock body scroll while the royal envelope opening is active
  useEffect(() => {
    if (!hasEntered) {
      document.body.classList.add("no-scroll");
      window.scrollTo(0, 0);
    } else {
      document.body.classList.remove("no-scroll");
    }

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [hasEntered]);

  // Activate GSAP ScrollTrigger animations once the main site is revealed
  useScrollAnimation(mainRef, hasEntered);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "hi" : "en"));
  }, []);

  const handleStartMusic = useCallback(() => {
    musicRef.current?.startMusic();
  }, []);

  const handleToggleMusic = useCallback(() => {
    musicRef.current?.toggleMusic();
  }, []);

  const handleEnterComplete = useCallback(() => {
    setHasEntered(true);
  }, []);

  return (
    <div data-lang={lang}>
      {/* Persistent audio element — never restarts on language switch */}
      <MusicPlayer
        ref={musicRef}
        onPlayingChange={setIsPlaying}
        onErrorChange={setAudioError}
      />

      {/* Lightweight drifting rose petals */}
      <RosePetals />

      {/* First Screen: Realistic 3D Royal Envelope & Palace Doors */}
      {!hasEntered && (
        <InvitationOpening
          t={t}
          lang={lang}
          onToggleLang={handleToggleLang}
          onStartMusic={handleStartMusic}
          onEnterComplete={handleEnterComplete}
        />
      )}

      {/* Main Wedding Website (mounted behind doors for seamless reveal) */}
      <div ref={mainRef} aria-hidden={!hasEntered}>
        {hasEntered && (
          <Navbar t={t} lang={lang} onToggleLang={handleToggleLang} />
        )}

        <main>
          <Hero t={t} lang={lang} hasEntered={hasEntered} />
          <OurStory t={t} />
          <WeddingEvents t={t} lang={lang} />
          <Countdown t={t} />
          <Gallery t={t} />
          <Venue t={t} />
          <RSVP t={t} />
        </main>

        <Footer t={t} />
      </div>

      {/* Coordinated Smart Floating Button (Music <-> Scroll-to-Top) */}
      {hasEntered && (
        <ScrollToTop
          t={t}
          isPlaying={isPlaying}
          audioError={audioError}
          onToggleMusic={handleToggleMusic}
        />
      )}
    </div>
  );
}