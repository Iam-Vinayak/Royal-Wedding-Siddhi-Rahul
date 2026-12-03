import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { WEDDING_CONFIG } from "../data/weddingConfig";

const MusicPlayer = forwardRef(function MusicPlayer(
  { onPlayingChange, onErrorChange },
  ref
) {
  const audioRef = useRef(null);
  const fadeFrameRef = useRef(null);
  const isPlayingRef = useRef(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (from, to, durationMs, onDone) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelFade();
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * progress));

        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onDone?.();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const playWithFade = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.volume = 0;
      await audio.play();
      isPlayingRef.current = true;
      onErrorChange?.(false);
      onPlayingChange?.(true);
      fadeVolume(0, WEDDING_CONFIG.audio.targetVolume, WEDDING_CONFIG.audio.fadeInMs);
    } catch {
      isPlayingRef.current = false;
      onPlayingChange?.(false);
    }
  }, [fadeVolume, onErrorChange, onPlayingChange]);

  const pauseWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    isPlayingRef.current = false;
    onPlayingChange?.(false);

    fadeVolume(audio.volume, 0, WEDDING_CONFIG.audio.fadeOutMs, () => {
      audio.pause();
    });
  }, [fadeVolume, onPlayingChange]);

  const toggleMusic = useCallback(() => {
    if (isPlayingRef.current) {
      pauseWithFade();
    } else {
      playWithFade();
    }
  }, [pauseWithFade, playWithFade]);

  useImperativeHandle(
    ref,
    () => ({
      startMusic: playWithFade,
      pauseMusic: pauseWithFade,
      toggleMusic,
    }),
    [playWithFade, pauseWithFade, toggleMusic]
  );

  useEffect(() => {
    return () => {
      cancelFade();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [cancelFade]);

  return (
    <audio
      ref={audioRef}
      src={WEDDING_CONFIG.audio.src}
      loop
      preload="none"
      onError={() => {
        isPlayingRef.current = false;
        onPlayingChange?.(false);
        onErrorChange?.(true);
      }}
    />
  );
});

export default MusicPlayer;