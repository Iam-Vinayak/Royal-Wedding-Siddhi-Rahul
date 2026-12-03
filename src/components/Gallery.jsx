import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ZoomIn } from "lucide-react";
import { WEDDING_CONFIG } from "../data/weddingConfig";

export default function Gallery({ t }) {
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveItem(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeItem]);

  return (
    <section
      id="gallery"
      className="gallery-section"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <header className="section-header gsap-fade-up">
          <span className="section-eyebrow">{t.gallery.eyebrow}</span>
          <h2 id="gallery-title" className="section-title">
            {t.gallery.title}
          </h2>
          <div className="royal-divider" aria-hidden="true">
            <span className="royal-divider-diamond" />
          </div>
          <p className="section-subtitle">{t.gallery.subtitle}</p>
        </header>

        <div className="gallery-grid gsap-stagger-right">
          {WEDDING_CONFIG.gallery.map((item) => {
            const copy = t.gallery.items[item.id];
            return (
              <button
                key={item.id}
                type="button"
                data-theme={item.id}
                className={`gallery-item gsap-stagger-item ${
                  item.tall ? "tall" : ""
                }`}
                onClick={() =>
                  setActiveItem({
                    id: item.id,
                    src: item.src,
                    caption: copy.caption,
                    alt: copy.alt,
                  })
                }
                aria-label={`${t.gallery.openAriaPrefix} ${copy.caption}`}
              >
                <img
                  src={item.src}
                  alt={copy.alt}
                  className="gallery-img"
                  loading="lazy"
                />
                <span className="gallery-overlay">
                  <span className="gallery-caption">{copy.caption}</span>
                  <ZoomIn
                    size={18}
                    className="gallery-zoom-icon"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActiveItem(null)}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActiveItem(null)}
              aria-label={t.gallery.closeAria}
            >
              <X size={22} />
            </button>

            <motion.div
              className="lightbox-dialog"
              data-theme={activeItem.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="lightbox-img"
              />
              <p className="lightbox-caption gallery-caption">
                {activeItem.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}