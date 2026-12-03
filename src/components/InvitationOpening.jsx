import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LanguageSwitcher from "./LanguageSwitcher";
import { WEDDING_CONFIG } from "../data/weddingConfig";

const GOLD_PARTICLES = [
  { left: "10%", top: "18%", size: "4px", dur: "8s", delay: "0s" },
  { left: "24%", top: "74%", size: "5px", dur: "10s", delay: "1.2s" },
  { left: "38%", top: "24%", size: "3px", dur: "9s", delay: "2.4s" },
  { left: "62%", top: "16%", size: "5px", dur: "11s", delay: "0.7s" },
  { left: "78%", top: "70%", size: "4px", dur: "8.5s", delay: "1.8s" },
  { left: "88%", top: "30%", size: "4px", dur: "9.5s", delay: "0.4s" },
  { left: "16%", top: "48%", size: "3px", dur: "10.5s", delay: "2.1s" },
  { left: "84%", top: "54%", size: "3px", dur: "9s", delay: "1.5s" },
];

export default function InvitationOpening({
  t,
  lang,
  onToggleLang,
  onStartMusic,
  onEnterComplete,
}) {
  const stageRef = useRef(null);
  const envelope3dRef = useRef(null);
  const flapRef = useRef(null);
  const sealWrapRef = useRef(null);
  const sealBtnRef = useRef(null);
  const crackRef = useRef(null);
  const sparkleRef = useRef(null);
  const cardRef = useRef(null);
  const hintRef = useRef(null);
  const burstRef = useRef(null);
  const doorsLayerRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);

  const [phase, setPhase] = useState("sealed"); // sealed | opening | open | entering

  const { contextSafe } = useGSAP({ scope: stageRef });

  const handleSealClick = contextSafe(() => {
    if (phase !== "sealed") return;
    setPhase("opening");

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set(sealWrapRef.current, { autoAlpha: 0 });
      gsap.set(hintRef.current, { autoAlpha: 0 });
      gsap.set(flapRef.current, { rotateX: -176, zIndex: 1 });
      gsap.set(cardRef.current, {
        autoAlpha: 1,
        y: -16,
        scale: 1.03,
        zIndex: 10,
      });
      setPhase("open");
      return;
    }

    const shards = stageRef.current.querySelectorAll(".wax-shard");
    const shardVectors = [
      { x: -58, y: -34, rotation: -42 },
      { x: 54, y: -38, rotation: 38 },
      { x: 64, y: 42, rotation: 55 },
      { x: -16, y: 66, rotation: -26 },
      { x: -62, y: 30, rotation: -52 },
    ];

    const tl = gsap.timeline({
      onComplete: () => setPhase("open"),
    });

    // STEP 1-5: Wax seal reaction, cracks, shard split & golden sparkle (~0.6s)
    tl.to(hintRef.current, { autoAlpha: 0, duration: 0.2 }, 0)
      .to(
        sealBtnRef.current,
        { scale: 0.9, duration: 0.14, ease: "power2.out" },
        0
      )
      .to(
        crackRef.current,
        { opacity: 1, duration: 0.16, ease: "power1.in" },
        0.1
      )
      .to(sealBtnRef.current, { opacity: 0, duration: 0.1 }, 0.24)
      .set(shards, { opacity: 1 }, 0.22)
      .to(
        shards,
        {
          x: (i) => shardVectors[i].x,
          y: (i) => shardVectors[i].y + 28,
          rotation: (i) => shardVectors[i].rotation,
          scale: 0.72,
          opacity: 0,
          duration: 0.48,
          ease: "power2.in",
          stagger: 0.02,
        },
        0.24
      )
      .to(
        sparkleRef.current,
        {
          opacity: 0.95,
          scale: 1.35,
          duration: 0.25,
          ease: "power2.out",
        },
        0.24
      )
      .to(
        sparkleRef.current,
        {
          opacity: 0,
          scale: 1.8,
          duration: 0.35,
          ease: "power2.in",
        },
        0.46
      )
      .set(sealWrapRef.current, { pointerEvents: "none" }, 0.6)

      // STEP 6: Realistic 3D upper flap opening (~1.2s)
      .to(
        flapRef.current,
        {
          rotateX: -176,
          duration: 1.2,
          ease: "power3.inOut",
        },
        0.58
      )
      .set(flapRef.current, { zIndex: 1 }, 1.15)

      // STEP 7: Invitation card rises smoothly from inside envelope (~1.5s)
      .set(cardRef.current, { opacity: 1 }, 1.35)
      .to(
        cardRef.current,
        {
          y: -140,
          scale: 0.98,
          duration: 0.85,
          ease: "power2.out",
        },
        1.42
      )
      .set(cardRef.current, { zIndex: 12 }, 2.1)
      .to(
        envelope3dRef.current,
        {
          y: 44,
          duration: 0.85,
          ease: "power2.inOut",
        },
        2.05
      )
      .to(
        cardRef.current,
        {
          y: -48,
          scale: 1.06,
          boxShadow:
            "0 28px 70px rgba(10, 1, 5, 0.72), 0 0 36px rgba(232, 199, 123, 0.42)",
          duration: 0.8,
          ease: "power3.out",
        },
        2.18
      );
  });

  const handleEnterClick = contextSafe(() => {
    if (phase !== "open") return;
    setPhase("entering");

    // Trigger music strictly inside user gesture
    onStartMusic?.();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.to(stageRef.current, {
        autoAlpha: 0,
        duration: 0.4,
        onComplete: () => onEnterComplete?.(),
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => onEnterComplete?.(),
    });

    // STEP 1-5: Card glows & zooms toward camera while envelope recedes
    tl.to(
      cardRef.current,
      {
        scale: 1.24,
        boxShadow:
          "0 0 65px rgba(232, 199, 123, 0.85), 0 28px 80px rgba(10, 1, 5, 0.8)",
        duration: 0.75,
        ease: "power2.inOut",
      },
      0
    )
      .to(
        [".envelope-back", ".envelope-front-pocket", flapRef.current],
        {
          opacity: 0,
          scale: 0.86,
          duration: 0.65,
          ease: "power2.in",
        },
        0.1
      )
      .to(
        cardRef.current,
        {
          scale: 1.65,
          opacity: 0,
          duration: 0.65,
          ease: "power3.in",
        },
        0.65
      )

      // STEP 6-7: Golden light burst & royal palace doors appear
      .to(
        burstRef.current,
        {
          opacity: 0.92,
          duration: 0.45,
          ease: "power2.out",
        },
        0.72
      )
      .to(
        doorsLayerRef.current,
        {
          opacity: 1,
          duration: 0.35,
          ease: "power2.out",
        },
        0.82
      )
      .to(
        burstRef.current,
        {
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        },
        1.15
      )
      .to(
        [".opening-velvet-bg", ".opening-arch-pattern", ".opening-particles"],
        {
          opacity: 0,
          duration: 0.35,
        },
        1.25
      )
      .set(stageRef.current, { background: "transparent" }, 1.32)

      // STEP 8-10: Enormous royal palace doors open outward revealing the website
      .to(
        leftDoorRef.current,
        {
          xPercent: -102,
          rotateY: 32,
          duration: 1.35,
          ease: "power3.inOut",
        },
        1.32
      )
      .to(
        rightDoorRef.current,
        {
          xPercent: 102,
          rotateY: -32,
          duration: 1.35,
          ease: "power3.inOut",
        },
        1.32
      )
      .to(
        stageRef.current,
        {
          autoAlpha: 0,
          duration: 0.3,
        },
        2.5
      );
  });

  return (
    <div
      ref={stageRef}
      className="opening-stage"
      role="dialog"
      aria-modal="true"
      aria-label={t.opening.cardAria}
    >
      <div className="opening-velvet-bg" aria-hidden="true" />
      <div className="opening-arch-pattern" aria-hidden="true" />

      {/* Subtle golden particles */}
      <div className="opening-particles" aria-hidden="true">
        {GOLD_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="gold-dust"
            style={{
              left: p.left,
              top: p.top,
              "--dust-size": p.size,
              "--dust-dur": p.dur,
              "--dust-delay": p.delay,
            }}
          />
        ))}
      </div>

      {/* Language switch available right on the opening screen */}
      <div className="opening-lang-slot">
        <LanguageSwitcher t={t} lang={lang} onToggle={onToggleLang} />
      </div>

      {/* 3D Physical Royal Envelope */}
      <div className="envelope-scene">
        <div ref={envelope3dRef} className="envelope-3d">
          <div className="envelope-back" aria-hidden="true" />

          {/* Invitation Card inside the envelope */}
          <article
            ref={cardRef}
            className={`invite-card ${phase === "open" ? "is-interactive" : ""}`}
            aria-hidden={phase === "sealed"}
          >
            <p className="card-ganesh">{t.ganesh}</p>
            <p className="card-eyebrow">{t.royalWedding}</p>
            <h1 className="card-couple">{t.coupleNames}</h1>
            <p className="card-tagline">{t.tagline}</p>
            <div className="royal-divider" style={{ margin: "0.45rem auto" }}>
              <span className="royal-divider-diamond" />
            </div>
            <p className="card-meta">{t.weddingDate}</p>
            <p className="card-location">{t.location}</p>
            <button
              type="button"
              className="btn-royal-gold card-enter-btn"
              onClick={handleEnterClick}
              disabled={phase !== "open"}
            >
              {t.opening.enterBtn}
            </button>
          </article>

          {/* Front Folds & Pocket */}
          <div className="envelope-front-pocket" aria-hidden="true">
            <div className="envelope-side-left" />
            <div className="envelope-side-right" />
            <div className="envelope-pocket-bottom" />
            <div className="envelope-pocket-border" />
          </div>

          {/* Upper 3D Flap */}
          <div ref={flapRef} className="envelope-flap" aria-hidden="true">
            <div className="envelope-flap-face" />
            <div className="envelope-flap-gold-trim" />
          </div>

          {/* Interactive Golden Wax Seal */}
          <div ref={sealWrapRef} className="wax-seal-wrap">
            <button
              ref={sealBtnRef}
              type="button"
              className="wax-seal-btn"
              onClick={handleSealClick}
              aria-label={t.opening.sealAria}
              disabled={phase !== "sealed"}
            >
              <span className="wax-seal-ring">
                <span className="wax-seal-monogram">
                  {WEDDING_CONFIG.couple.monogram}
                </span>
              </span>

              {/* Subtle realistic crack lines */}
              <svg
                ref={crackRef}
                className="wax-crack-svg"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <path
                  d="M50 50 L28 18 M50 50 L74 22 M50 50 L82 62 M50 50 L44 86 M50 50 L18 68"
                  stroke="#260713"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </button>

            {/* Wax pieces for split animation */}
            <span className="wax-shard wax-shard-1" aria-hidden="true" />
            <span className="wax-shard wax-shard-2" aria-hidden="true" />
            <span className="wax-shard wax-shard-3" aria-hidden="true" />
            <span className="wax-shard wax-shard-4" aria-hidden="true" />
            <span className="wax-shard wax-shard-5" aria-hidden="true" />

            {/* Soft golden sparkle */}
            <span ref={sparkleRef} className="seal-sparkle" aria-hidden="true" />
          </div>

          <p ref={hintRef} className="envelope-hint">
            {t.opening.sealHint}
          </p>
        </div>
      </div>

      {/* Golden Light Burst + Enormous Royal Palace Doors */}
      <div ref={burstRef} className="palace-golden-burst" aria-hidden="true" />
      <div ref={doorsLayerRef} className="palace-doors-layer" aria-hidden="true">
        <div ref={leftDoorRef} className="palace-door palace-door-left">
          <div className="palace-door-arch">
            <span className="palace-door-handle" />
          </div>
        </div>
        <div ref={rightDoorRef} className="palace-door palace-door-right">
          <div className="palace-door-arch">
            <span className="palace-door-handle" />
          </div>
        </div>
      </div>
    </div>
  );
}