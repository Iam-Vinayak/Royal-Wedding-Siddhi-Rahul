import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Calendar, MapPin, Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "../data/weddingConfig";

export default function Hero({ t, lang, hasEntered }) {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      if (!hasEntered || !heroRef.current) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        ".hero-bg-img",
        { scale: 1.14 },
        { scale: 1.02, duration: 2.8, ease: "power2.out" },
        0
      )
        .from(
          ".hero-arch-frame",
          {
            y: 34,
            opacity: 0,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.1
        )
        .from(
          ".hero-stagger",
          {
            y: 26,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.32
        )
        .from(
          ".hero-char",
          {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.48
        );
    },
    { scope: heroRef, dependencies: [hasEntered, lang] }
  );

  // Split letter-by-letter for English, word-by-word for Hindi (preserves Devanagari ligatures)
  const nameTokens =
    lang === "hi"
      ? t.coupleNames.split(" ")
      : Array.from(t.coupleNames);

  return (
    <section id="hero" ref={heroRef} className="hero-section">
      <div className="hero-bg-wrap" aria-hidden="true">
        <img
          src={WEDDING_CONFIG.assets.palace}
          alt={t.hero.bgAlt}
          className="hero-bg-img gsap-parallax"
          fetchPriority="high"
        />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-arch-frame">
        <p className="hero-ganesh hero-stagger">{t.ganesh}</p>
        <p className="hero-invite-line hero-stagger">
          {t.hero.cordiallyInvited}
        </p>
        <p className="hero-royal-title hero-stagger">{t.royalWedding}</p>

        <h1 className="hero-names" aria-label={t.coupleNames}>
          {nameTokens.map((token, idx) => (
            <span
              key={`${lang}-${idx}`}
              className="hero-char"
              aria-hidden="true"
            >
              {token === " " ? "\u00A0" : token}
              {lang === "hi" && idx < nameTokens.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h1>

        <p className="hero-tagline hero-stagger">{t.tagline}</p>

        <div className="royal-divider hero-stagger" aria-hidden="true">
          <span className="royal-divider-diamond" />
        </div>

        <div className="hero-date-location hero-stagger">
          <span className="hero-meta-pill">
            <Calendar size={16} aria-hidden="true" />
            <span>{t.weddingDate}</span>
          </span>
          <span className="hero-meta-pill">
            <MapPin size={16} aria-hidden="true" />
            <span>{t.location}</span>
          </span>
        </div>

        <div className="hero-stagger">
          <a href="#story" className="btn-royal-gold">
            <Sparkles size={17} aria-hidden="true" />
            <span>{t.hero.exploreBtn}</span>
          </a>
        </div>
      </div>

      <a href="#story" className="scroll-indicator">
        <span className="scroll-indicator-mouse" aria-hidden="true">
          <span className="scroll-indicator-dot" />
        </span>
        <span>{t.hero.scrollHint}</span>
      </a>
    </section>
  );
}