import { ExternalLink, MapPin } from "lucide-react";
import { WEDDING_CONFIG } from "../data/weddingConfig";

export default function Venue({ t }) {
  return (
    <section
      id="venue"
      className="venue-section"
      aria-labelledby="venue-title"
    >
      <img
        src={WEDDING_CONFIG.assets.palace}
        alt={t.venue.bgAlt}
        className="venue-bg gsap-parallax"
        loading="lazy"
      />
      <div className="venue-scrim" aria-hidden="true" />

      <div className="container">
        <div className="venue-card gsap-fade-up">
          <div className="venue-pin-wrap" aria-hidden="true">
            <MapPin size={28} />
          </div>

          <span className="section-eyebrow">{t.venue.eyebrow}</span>
          <h2 id="venue-title" className="section-title">
            {t.venue.title}
          </h2>

          <div className="royal-divider" aria-hidden="true">
            <span className="royal-divider-diamond" />
          </div>

          <p className="venue-address">{t.venue.address}</p>
          <p className="venue-quote">{t.venue.quote}</p>

          <a
            href={WEDDING_CONFIG.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal-gold"
          >
            <MapPin size={17} aria-hidden="true" />
            <span>{t.venue.mapBtn}</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}