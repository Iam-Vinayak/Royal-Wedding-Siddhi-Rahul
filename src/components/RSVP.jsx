import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/weddingConfig";

export default function RSVP({ t }) {
  const whatsappUrl = buildWhatsAppUrl(t.rsvp.whatsappMessage);

  return (
    <section id="rsvp" className="rsvp-section" aria-labelledby="rsvp-title">
      <div className="container">
        <div className="rsvp-card gsap-fade-up">
          <span className="section-eyebrow">{t.rsvp.eyebrow}</span>
          <h2 id="rsvp-title" className="section-title">
            {t.rsvp.title}
          </h2>

          <div className="royal-divider" aria-hidden="true">
            <span className="royal-divider-diamond" />
          </div>

          <p className="rsvp-text">{t.rsvp.body}</p>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal-gold btn-whatsapp"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <MessageCircle size={19} aria-hidden="true" />
            <span>{t.rsvp.whatsappBtn}</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}