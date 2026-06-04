 "use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import styles from './Hero.module.css';
import CinematicLayer from './CinematicLayer';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fgVideoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true); // Must start muted for autoplay policies
  const [showHint, setShowHint] = useState(true);

  const videoSrc = "portfolio video.mp4";

  // Handle GSAP Entrances
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in the video overlay gently
      gsap.fromTo(`.${styles.fgVideoContainer}`, 
        { opacity: 0 }, 
        { opacity: 1, duration: 2, ease: "power2.inOut" }
      );

      // Stagger text reveals
      gsap.fromTo('.gsap-reveal', 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.5 }
      );

      // Animate Scroll Line
      gsap.to(`.${styles.scrollLineInner}`, {
        y: 40,
        repeat: -1,
        duration: 1.5,
        ease: "power2.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Auto-hide the "Tap for sound" hint
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  // Video Control Handlers
  const togglePlay = () => {
    if (fgVideoRef.current && bgVideoRef.current) {
      if (isPlaying) {
        fgVideoRef.current.pause();
        bgVideoRef.current.pause();
      } else {
        fgVideoRef.current.play();
        bgVideoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (fgVideoRef.current) {
      fgVideoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
      setShowHint(false); // Hide hint immediately if user interacts
    }
  };

  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section ref={containerRef} className={styles.heroSection}>
      
      {/* Background Ambient Blurred Video */}
      <div className={styles.bgVideoContainer}>
        <video 
          ref={bgVideoRef}
          src={videoSrc}
          className={styles.bgVideo}
          autoPlay 
          loop 
          muted 
          playsInline
        />
      </div>

      {/* Foreground Main Video */}
      <div className={styles.fgVideoContainer}>
        <video 
          ref={fgVideoRef}
          src={videoSrc}
          className={styles.fgVideo}
          autoPlay 
          loop 
          muted={isMuted}
          playsInline
        />
      </div>

      {/* Cinematic Vignette / Gradients */}
      <div className={styles.overlay} />

      {/* Three.js Particle Overlay */}
      <div className={styles.canvasContainer}>
        <CinematicLayer />
      </div>

      {/* Content Layout */}
      <div className={styles.contentContainer}>
        <p className={`${styles.tagline} gsap-reveal`}>
          Software Developer • Digital Creator
        </p>
        
        <h1 className={styles.nameWrapper}>
          <span className={`${styles.firstName} gsap-reveal`}>Jeeva</span>
        </h1>
        
        <p className={`${styles.role} gsap-reveal`}>
          Building modern web experiences, scalable applications, and 
          impactful digital products blending artificial intelligence 
          with modern frontend engineering.
        </p>
      </div>

      {/* Glassmorphism Controls */}
      <div className={`${styles.controlsWrapper} gsap-reveal`}>
        <div 
          className={styles.soundHint} 
          style={{ opacity: showHint ? 1 : 0, pointerEvents: showHint ? 'auto' : 'none' }}
        >
          Tap for sound
        </div>
        
        <button className={styles.controlButton} onClick={toggleMute} aria-label="Toggle Mute">
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        
        <button className={styles.controlButton} onClick={togglePlay} aria-label="Toggle Play">
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className={`${styles.scrollIndicator} gsap-reveal`} onClick={scrollToNext}>
        <span className={styles.scrollText}>Scroll</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollLineInner} />
        </div>
      </div>
    </section>
  );
}
