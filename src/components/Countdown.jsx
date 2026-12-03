import { AnimatePresence, motion } from "motion/react";
import { useWeddingCountdown } from "../hooks/useWeddingCountdown";

function padTwo(value) {
  return String(value).padStart(2, "0");
}

export default function Countdown({ t }) {
  const { days, hours, minutes, seconds, isArrived } = useWeddingCountdown();

  const units = [
    { key: "days", value: String(days), label: t.countdown.days },
    { key: "hours", value: padTwo(hours), label: t.countdown.hours },
    { key: "minutes", value: padTwo(minutes), label: t.countdown.minutes },
    { key: "seconds", value: padTwo(seconds), label: t.countdown.seconds },
  ];

  return (
    <section
      id="countdown"
      className="countdown-section"
      aria-labelledby="countdown-title"
    >
      <div className="container">
        <header className="section-header gsap-fade-up">
          <span className="section-eyebrow">{t.countdown.eyebrow}</span>
          <h2 id="countdown-title" className="section-title">
            {t.countdown.title}
          </h2>
          <div className="royal-divider" aria-hidden="true">
            <span className="royal-divider-diamond" />
          </div>
          <p className="section-subtitle">{t.countdown.subtitle}</p>
        </header>

        {isArrived ? (
          <div className="countdown-arrived gsap-fade-up" role="status">
            {t.countdown.arrived}
          </div>
        ) : (
          <div
            className="countdown-grid gsap-stagger-right"
            role="timer"
            aria-label={t.countdown.title}
          >
            {units.map((unit) => (
              <div key={unit.key} className="countdown-box gsap-stagger-item">
                <div style={{ overflow: "hidden" }}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      className="countdown-value"
                      initial={{ y: -14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 14, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="countdown-label">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}