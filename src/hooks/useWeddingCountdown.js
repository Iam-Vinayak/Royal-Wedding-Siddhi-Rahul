import { useEffect, useState } from "react";
import { WEDDING_CONFIG } from "../data/weddingConfig";

function computeTimeLeft(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());

  if (diff === 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isArrived: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isArrived: false,
  };
}

export function useWeddingCountdown(
  targetISO = WEDDING_CONFIG.weddingDateISO
) {
  const targetMs = new Date(targetISO).getTime();

  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetMs));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));

    const timerId = window.setInterval(() => {
      const next = computeTimeLeft(targetMs);
      setTimeLeft(next);

      if (next.isArrived) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetMs]);

  return timeLeft;
}