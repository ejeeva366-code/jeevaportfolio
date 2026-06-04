"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './TechStack.module.css';

// Using Devicon CDN for high-quality developer logos
const technologies = [
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
];

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    // We use IntersectionObserver to detect when the user scrolls to this section
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // 1. Fade and slide the title in
          gsap.to(`.${styles.title}`, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
          });
          
          // 2. Stagger the cards in one by one
          gsap.to(`.${styles.card}`, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15, // Delay between each card popping up
            ease: 'power3.out',
            delay: 0.3
          });
          
          // Stop observing once the animation plays so it doesn't repeat constantly
          observer.disconnect(); 
        }
      },
      { threshold: 0.2 } // Trigger when 20% of the section is visible
    );

    if (sectionRef.current) {
      // Set the starting positions for the animations (pushed down and invisible)
      gsap.set(`.${styles.title}`, { y: 40, opacity: 0 });
      gsap.set(`.${styles.card}`, { y: 60, opacity: 0 });
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <h2 className={styles.title}>Technologies I Know</h2>
      
      <div className={styles.grid}>
        {technologies.map((tech) => (
          <div key={tech.name} className={styles.card}>
            <img src={tech.icon} alt={`${tech.name} logo`} className={styles.logo} />
            <span className={styles.name}>{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}