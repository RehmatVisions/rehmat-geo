"use client";

import { useEffect, useRef, useState } from "react";

export default function HoverVideo() {
  const shellRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const shell = shellRef.current;
    const video = videoRef.current;
    if (!shell || !video || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.2) {
        video.pause();
        setPlaying(false);
      }
    }, { threshold: [0, 0.2, 0.5] });

    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      video.volume = 1;
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      ref={shellRef}
      className="hero-hover-video-shell"
      onClick={togglePlayback}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          togglePlayback();
        }
      }}
      aria-label={playing ? "Pause VezelAI walkthrough" : "Play VezelAI walkthrough with sound"}
    >
      <video
        ref={videoRef}
        className="hero-demo-video"
        width="1280"
        height="848"
        playsInline
        preload="none"
        poster="/assets/vezelai-hero-poster.jpg"
        controls
        aria-label="VezelAI Business Hub and Business Agent walkthrough"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/assets/vezelai-hero.mp4" type="video/mp4" />
        <source src="/assets/1797340813762.mp4" type="video/mp4" />
      </video>
      {!playing && <div className="hero-video-hint">Click to play with sound</div>}
    </div>
  );
}
