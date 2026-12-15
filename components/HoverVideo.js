"use client";

import { useRef, useState } from "react";

export default function HoverVideo() {
  const videoRef = useRef(null);
  const [soundReady, setSoundReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  const startPreview = async () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    try {
      await video.play();
      setPlaying(true);
      setSoundReady(false);
    } catch {
      video.muted = true;
      try {
        await video.play();
        setPlaying(true);
        setSoundReady(true);
      } catch {
        setPlaying(false);
        setSoundReady(true);
      }
    }
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    video.muted = true;
    setPlaying(false);
    setSoundReady(false);
  };

  const toggleFromTap = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      try {
        await video.play();
        setPlaying(true);
        setSoundReady(false);
      } catch {
        video.muted = true;
        setSoundReady(true);
      }
    } else if (video.muted) {
      video.muted = false;
      setSoundReady(false);
    } else {
      video.pause();
      video.currentTime = 0;
      setPlaying(false);
    }
  };

  return (
    <div
      className="hero-hover-video-shell"
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      onClick={toggleFromTap}
      role="group"
      aria-label="Hover or tap to preview the VezelAI walkthrough with sound"
    >
      <video
        ref={videoRef}
        className="hero-demo-video"
        width="1632"
        height="1080"
        playsInline
        preload="none"
        poster="/assets/vezelai-hero-poster.jpg"
        aria-label="VezelAI Business Hub and Business Agent walkthrough"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/assets/vezelai-hero.mp4" type="video/mp4" />
        <source src="/assets/1797340813762.mp4" type="video/mp4" />
      </video>
      <div className="hero-video-hint" aria-live="polite">
        {soundReady ? "Tap to enable sound" : playing ? "Playing · move away to pause" : "Hover to preview · tap for sound"}
      </div>
      {soundReady && <button className="hero-video-sound-button" type="button" onClick={(event) => { event.stopPropagation(); const video = videoRef.current; if (video) { video.muted = false; video.play().then(() => setSoundReady(false)).catch(() => {}); } }}>Enable sound</button>}
    </div>
  );
}
