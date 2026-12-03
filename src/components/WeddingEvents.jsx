import { Calendar, Clock } from "lucide-react";
import { WEDDING_CONFIG } from "../data/weddingConfig";

export default function WeddingEvents({ t, lang }) {
  return (
    <section
      id="events"
      className="events-section"
      aria-labelledby="events-title"
    >
      <div className="container">
        <header className="section-header gsap-fade-up">
          <span className="section-eyebrow">{t.events.eyebrow}</span>
          <h2 id="events-title" className="section-title">
            {t.events.title}
          </h2>
          <div className="royal-divider" aria-hidden="true">
            <span className="royal-divider-diamond" />
          </div>
          <p className="section-subtitle">{t.events.subtitle}</p>
        </header>

        <div className="events-grid gsap-stagger-right">
          {WEDDING_CONFIG.events.map((event) => {
            const copy = t.events.items[event.id];
            const dateText = lang === "hi" ? event.dateHi : event.dateEn;
            const timeText = lang === "hi" ? event.timeHi : event.timeEn;

            return (
              <article
                key={event.id}
                className={`event-card ${event.themeClass} gsap-stagger-item`}
              >
                <img
                  src={event.image}
                  alt={copy.alt}
                  className="event-bg"
                  loading="lazy"
                />
                <div className="event-scrim" aria-hidden="true" />

                <span className="event-badge">{copy.badge}</span>
                <h3 className="event-title">{copy.title}</h3>

                <div className="event-meta">
                  <span className="event-meta-item">
                    <Calendar size={16} aria-hidden="true" />
                    <span>{dateText}</span>
                  </span>
                  <span className="event-meta-item">
                    <Clock size={16} aria-hidden="true" />
                    <span>{timeText}</span>
                  </span>
                </div>

                <p className="event-desc">{copy.description}</p>

                {event.isSampleDate && (
                  <p className="event-sample-note">{t.events.sampleNote}</p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}