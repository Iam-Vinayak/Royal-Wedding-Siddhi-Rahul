import { WEDDING_CONFIG } from "../data/weddingConfig";

export default function Footer({ t }) {
  return (
    <footer className="royal-footer">
      <div className="container gsap-fade-up">
        <div className="footer-monogram" aria-hidden="true">
          {WEDDING_CONFIG.couple.monogram}
        </div>
        <h1 className="footer-names">{t.coupleNames}</h1>
        <div className="royal-divider" aria-hidden="true">
          <span className="royal-divider-diamond" />
        </div>
        <p className="footer-thanks">{t.footer.thanks}</p>
        <p className="footer-meta">{t.footer.meta}</p>
      </div>
    </footer>
  );
}