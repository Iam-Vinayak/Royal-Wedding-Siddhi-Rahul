import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, VolumeX } from "lucide-react";

function MusicIcon({ isPlaying }) {
  if (isPlaying) {
    return (
      <span className="music-bars" aria-hidden="true">
        <span className="music-bar" />
        <span className="music-bar" />
        <span className="music-bar" />
      </span>
    );
  }
  return <VolumeX size={20} aria-hidden="true" />;
}

export default function ScrollToTop({
  t,
  isPlaying,
  audioError,
  onToggleMusic,
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 360);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const musicAria = audioError
    ? t.controls.audioUnavailable
    : isPlaying
    ? t.controls.pauseMusicAria
    : t.controls.playMusicAria;

  return (
    <div className="floating-controls">
      {/* Secondary music toggle appears while scrolled so audio stays accessible */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            type="button"
            className="fab-btn fab-secondary"
            onClick={onToggleMusic}
            aria-label={musicAria}
            title={musicAria}
            initial={{ opacity: 0, y: 12, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <MusicIcon isPlaying={isPlaying} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Primary smart button: Music at top -> Scroll-to-Top after scrolling */}
      <motion.button
        type="button"
        className="fab-btn fab-primary"
        onClick={isScrolled ? handleScrollTop : onToggleMusic}
        aria-label={isScrolled ? t.controls.scrollTopAria : musicAria}
        title={isScrolled ? t.controls.scrollTopAria : musicAria}
        whileTap={{ scale: 0.92 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isScrolled ? (
            <motion.span
              key="scroll-up"
              initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22 }}
              style={{ display: "grid", placeItems: "center" }}
            >
              <ArrowUp size={21} aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="music-primary"
              initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22 }}
              style={{ display: "grid", placeItems: "center" }}
            >
              <MusicIcon isPlaying={isPlaying} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}