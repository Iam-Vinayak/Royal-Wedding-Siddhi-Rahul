import { useEffect, useState } from "react";

const ALL_PETALS = [
  { x: "6%", size: "15px", dur: "14s", delay: "0s", drift: "38px", opacity: 0.62 },
  { x: "14%", size: "19px", dur: "17s", delay: "2.5s", drift: "-44px", opacity: 0.54 },
  { x: "23%", size: "13px", dur: "13s", delay: "5.2s", drift: "32px", opacity: 0.6 },
  { x: "31%", size: "17px", dur: "16s", delay: "1.1s", drift: "-35px", opacity: 0.5 },
  { x: "40%", size: "14px", dur: "15s", delay: "6.4s", drift: "46px", opacity: 0.58 },
  { x: "49%", size: "18px", dur: "18s", delay: "3.1s", drift: "-40px", opacity: 0.52 },
  { x: "58%", size: "15px", dur: "14.5s", delay: "7.8s", drift: "34px", opacity: 0.6 },
  { x: "66%", size: "16px", dur: "16.5s", delay: "0.8s", drift: "-48px", opacity: 0.55 },
  { x: "74%", size: "13px", dur: "13.5s", delay: "4.3s", drift: "30px", opacity: 0.58 },
  { x: "82%", size: "19px", dur: "17.5s", delay: "2.0s", drift: "-38px", opacity: 0.52 },
  { x: "89%", size: "15px", dur: "15.5s", delay: "6.0s", drift: "28px", opacity: 0.6 },
  { x: "94%", size: "14px", dur: "14s", delay: "3.7s", drift: "-32px", opacity: 0.54 },
];

export default function RosePetals() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    sync();
    mobileQuery.addEventListener("change", sync);
    motionQuery.addEventListener("change", sync);

    return () => {
      mobileQuery.removeEventListener("change", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, []);

  if (reducedMotion) return null;

  const visiblePetals = isMobile ? ALL_PETALS.slice(0, 6) : ALL_PETALS;

  return (
    <div className="petals-layer" aria-hidden="true">
      {visiblePetals.map((petal, idx) => (
        <span
          key={idx}
          className="rose-petal"
          style={{
            "--petal-x": petal.x,
            "--petal-size": petal.size,
            "--petal-dur": petal.dur,
            "--petal-delay": petal.delay,
            "--petal-drift": petal.drift,
            "--petal-opacity": petal.opacity,
          }}
        />
      ))}
    </div>
  );
}