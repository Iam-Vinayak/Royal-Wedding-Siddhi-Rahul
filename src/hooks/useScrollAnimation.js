import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(containerRef, enabled = true) {
  useGSAP(
    () => {
      if (!enabled || !containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Top golden scroll progress bar
        const progressBar = document.querySelector(".scroll-progress-bar");
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          });
        }

        // 2. Clean fade-up for headings & text blocks
        gsap.utils
          .toArray(".gsap-fade-up, .gsap-reveal-left, .gsap-reveal-right")
          .forEach((el) => {
            gsap.from(el, {
              y: 36,
              opacity: 0,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            });
          });

        // 3. 3D Perspective Tilt Reveal (keeps golden frames & border-radius intact)
        const tiltTargets = gsap.utils.toArray(
          ".story-media-wrap, .event-card, .gallery-item"
        );

        tiltTargets.forEach((wrapper, idx) => {
          const parent = wrapper.parentElement;
          if (parent) {
            gsap.set(parent, { perspective: 1000 });
          }

          const tiltDir = idx % 2 === 0 ? 1 : -1;

          // Tilts in from bottom hinge and settles completely flat & framed
          gsap.fromTo(
            wrapper,
            {
              rotateX: 22,
              rotateY: 3 * tiltDir,
              y: 32,
              opacity: 0.6,
              transformOrigin: "50% 100%",
            },
            {
              rotateX: 0,
              rotateY: 0,
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top 95%",
                end: "top 42%",
                scrub: 1.1,
              },
            }
          );

          // Gentle inner image zoom inside clipped frame (no frame breakout)
          const img = wrapper.querySelector(
            ".story-img, .event-bg, .gallery-img"
          );
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.1 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: wrapper,
                  start: "top 95%",
                  end: "top 38%",
                  scrub: 1.1,
                },
              }
            );
          }
        });

        // 4. Countdown boxes clean stagger fade-up
        const countdownBoxes = gsap.utils.toArray(".countdown-box");
        if (countdownBoxes.length) {
          gsap.from(countdownBoxes, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".countdown-grid",
              start: "top 86%",
              once: true,
            },
          });
        }

        // 5. Background parallax images (Hero & Venue)
        gsap.utils.toArray(".gsap-parallax").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6, scale: 1.06 },
            {
              yPercent: 6,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        });
      });

      ScrollTrigger.refresh();

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [enabled] }
  );
}