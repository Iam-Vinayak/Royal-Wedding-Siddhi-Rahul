import { WEDDING_CONFIG } from "../data/weddingConfig";

export default function OurStory({ t }) {
  return (
    <section id="story" className="story-section" aria-labelledby="story-title">
      <div className="container">
        <header className="section-header gsap-fade-up">
          <span className="section-eyebrow">{t.story.eyebrow}</span>
          <h2 id="story-title" className="section-title">
            {t.story.title}
          </h2>
          <div className="royal-divider" aria-hidden="true">
            <span className="royal-divider-diamond" />
          </div>
        </header>

        <div className="story-grid">
          <div className="story-media-wrap gsap-reveal-left">
            <img
              src={WEDDING_CONFIG.assets.couple}
              alt={t.story.imageAlt}
              className="story-img gsap-image-mask"
              loading="lazy"
            />
          </div>

          <div className="story-content gsap-reveal-right">
            <h3 className="story-heading">{t.story.heading}</h3>
            <p className="story-body">{t.story.body}</p>
            <blockquote className="story-quote">{t.story.quote}</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}