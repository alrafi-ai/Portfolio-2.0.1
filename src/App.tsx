import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { DownloadsSection } from './components/DownloadsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero Entrance Stagger
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-portrait-wrap', {
        y: 30,
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 2. Smooth Floating Badges in Hero
      gsap.to('.hero-float-badge[data-float="slow"]', {
        y: -9,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-float-badge[data-float="reverse"]', {
        y: 9,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 3. Subtle Scroll Parallax on Hero Blurred Ambient Orbs
      gsap.utils.toArray<HTMLElement>('.hero-parallax-orb').forEach((orb) => {
        const speed = Number(orb.dataset.parallaxSpeed ?? '0.2');
        gsap.to(orb, {
          y: () => speed * 260,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // 4. Section Headers Subtle Entrance
      gsap.utils.toArray<HTMLElement>('.gsap-section-header').forEach((header) => {
        gsap.from(header, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: header,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 5. Smooth 3D Scroll Entrance (rotateX + scale + opacity) for Cards
      const revealCards = gsap.utils.toArray<HTMLElement>('.gsap-reveal-card');
      gsap.set(revealCards, {
        opacity: 0,
        y: 28,
        rotateX: 11,
        scale: 0.965,
        transformPerspective: 1000,
        transformOrigin: 'top center',
      });

      ScrollTrigger.batch(revealCards, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.76,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0a0a0f] text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <DownloadsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
