"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenisScroll } from "@/hooks/useLenisScroll";

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────
   HELPER: Detect mobile viewport
   ────────────────────────────────────────────── */
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);

  return isMobile;
}

const techStack = [
  {
    name: "HTML-5",
    color: "#E34F26",
    glowColor: "hsla(12, 78%, 52%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm3.2 5l1.3 13.9L12 21.1l6-2.2L19.3 5H4.7zm8.3 3H8v2h5l-.2 2.5-2.8.8-2.8-.8-.1-1.5H5.1l.2 3.5 4.7 1.3 4.7-1.3.5-5.5v-3.5H13z"/>
      </svg>
    ),
    points: [
      "Semântica estruturada focada em SEO",
      "Acessibilidade completa (WCAG)",
      "Carregamento otimizado de mídias"
    ]
  },
  {
    name: "Javascript",
    color: "#F7DF1E",
    glowColor: "hsla(53, 93%, 54%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm22 17.5h-2.1c-.1 1.2-.7 1.9-1.8 1.9-1.1 0-1.7-.6-1.7-1.8V13h-2.5v4.5c0 2.5 1.5 3.9 4.1 3.9 2.3 0 3.7-1.1 4-3.2h.2zm-6.2-7c0-2.3-1.4-3.5-3.8-3.5-2.2 0-3.7 1.1-4 3.2H10c.2-1.1.7-1.8 1.7-1.8 1 0 1.6.5 1.6 1.7v4.6c-.9-.4-2-.6-3.1-.6-2.3 0-4.1 1.1-4.1 3.4 0 2 1.5 3.3 3.6 3.3 1.8 0 2.9-.8 3.3-2.1h.1c.1 1 1 1.8 2.5 1.8 1 0 1.7-.3 2.1-.8l-.8-1.5c-.3.3-.6.4-1.1.4-.7 0-1.1-.4-1.1-1.3V10.5zm-5.7 6.4c0 .9-.6 1.4-1.4 1.4-.8 0-1.3-.5-1.3-1.3 0-.9.6-1.4 1.4-1.4.8 0 1.3.5 1.3 1.3z" />
      </svg>
    ),
    points: [
      "Interações dinâmicas e fluidas",
      "Manipulação eficiente do DOM",
      "Consumo de APIs assíncronas"
    ]
  },
  {
    name: "CSS 3",
    color: "#1572B6",
    glowColor: "hsla(205, 79%, 40%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm3.2 5l1.3 13.9L12 21.1l6-2.2L19.3 5H4.7zm8.3 3H8v2h5l-.2 2.5-2.8.8-2.8-.8-.1-1.5H5.1l.2 3.5 4.7 1.3 4.7-1.3.5-5.5V8z"/>
      </svg>
    ),
    points: [
      "Layouts modernos (Flexbox/Grid)",
      "Animações a 60FPS constantes",
      "Responsividade Mobile-First"
    ]
  },
  {
    name: "Typescript",
    color: "#3178C6",
    glowColor: "hsla(213, 60%, 49%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm22 17.5h-2.1c-.1 1.2-.7 1.9-1.8 1.9-1.1 0-1.7-.6-1.7-1.8V13h-2.5v4.5c0 2.5 1.5 3.9 4.1 3.9 2.3 0 3.7-1.1 4-3.2h.2zm-12.7-7v1.8H12v2H9.3v5.6c0 1.2.5 1.7 1.7 1.7h1v1.9c-.3.1-.7.2-1.3.2-2.1 0-3.3-1.1-3.3-3.3v-6.1H5.1v-2H7.4V8.5h1.9v2h2.7z"/>
      </svg>
    ),
    points: [
      "Código tipado e livre de bugs",
      "Escalabilidade para grandes apps",
      "Arquiteturas de dados consistentes"
    ]
  },
  {
    name: "Reactjs",
    color: "#61DAFB",
    glowColor: "hsla(193, 95%, 68%, 0.15)",
    icon: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
        <g stroke="currentColor">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    ),
    points: [
      "Componentização reutilizável",
      "Renderização ultra veloz (Virtual DOM)",
      "Ecossistema robusto e modular"
    ]
  },
  {
    name: "Nodejs",
    color: "#339933",
    glowColor: "hsla(120, 50%, 40%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M12 24c-.3 0-.6-.1-.8-.3l-9.5-5.5c-.5-.3-.8-.8-.8-1.4V5.8c0-.6.3-1.1.8-1.4L11.2.3c.5-.4 1.1-.4 1.6 0l9.5 5.5c.5.3.8.8.8 1.4v11c0 .6-.3 1.1-.8 1.4l-9.5 5.5c-.2.2-.5.3-.8.3zm-8-7.2l8 4.6 8-4.6V7.2l-8-4.6-8 4.6v9.6zm8-1.8c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"/>
      </svg>
    ),
    points: [
      "Backend de alta performance",
      "APIs RESTful rápidas e seguras",
      "I/O assíncrono orientado a eventos"
    ]
  },
  {
    name: "NPM",
    color: "#CB3837",
    glowColor: "hsla(0, 59%, 50%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm21 7h-6v9h-3V7H3v10h12V10h3v7h3V7z"/>
      </svg>
    ),
    points: [
      "Integração ágil de pacotes",
      "Gerenciamento de dependências",
      "Automação de tarefas do projeto"
    ]
  },
  {
    name: "firebase",
    color: "#FFCA28",
    glowColor: "hsla(45, 100%, 58%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M3.9 17.5L5.7 6.4c.1-.4.5-.6.8-.4l3.1 3.1 8.3-8.3c.3-.3.8-.3 1 0l2 2c.3.3.3.8 0 1.1L12.5 19.3c-.3.3-.8.3-1.1 0l-7.5-1.8zm2.6-.9l6 1.4 7.6-7.6-6-6-7.6 12.2zm4.5-5.9l1.6 1.6 3.1-3.1-4.7 1.5zm-5-3.1l-.8 4.9 3.1-3.1-2.3-1.8z"/>
      </svg>
    ),
    points: [
      "Realtime Database e Firestore",
      "Autenticação de usuários segura",
      "Funções Serverless rápidas"
    ]
  },
  {
    name: "sql-database",
    color: "#4479A1",
    glowColor: "hsla(205, 53%, 45%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M12 2C6.5 2 2 3.8 2 6v12c0 2.2 4.5 4 10 4s10-1.8 10-4V6c0-2.2-4.5-4-10-4zm0 2c4.4 0 8 1.3 8 2s-3.6 2-8 2-8-1.3-8-2 3.6-2 8-2zm0 6c4.4 0 8 1.3 8 2v2c0 .7-3.6 2-8 2s-8-1.3-8-2v-2c0-.7 3.6-2 8-2zm0 6c4.4 0 8 1.3 8 2v2c0 .7-3.6 2-8 2s-8-1.3-8-2v-2c0-.7 3.6-2 8-2z"/>
      </svg>
    ),
    points: [
      "Integridade relacional robusta",
      "Consultas estruturadas e indexes",
      "Segurança e escalabilidade ACID"
    ]
  },
  {
    name: "python",
    color: "#3776AB",
    glowColor: "hsla(207, 57%, 45%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M12 2c5.5 0 10 4.5 10 10s-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2zm-1.8 3.5c-.8 0-1.5.7-1.5 1.5v.8H12v1.5H8.7c-.8 0-1.5.7-1.5 1.5v3.3c0 .8.7 1.5 1.5 1.5h.8V12c0-.8.7-1.5 1.5-1.5h3.3c.8 0 1.5-.7 1.5-1.5v-.8c0-.8-.7-1.5-1.5-1.5H12V5.2h-1.8zm3.6 5c.8 0 1.5-.7 1.5-1.5v-.8h-3.3v-1.5H17c.8 0 1.5-.7 1.5-1.5V5.4c0-.8-.7-1.5-1.5-1.5h-.8V5.4c0 .8-.7 1.5-1.5 1.5h-3.3c-.8 0-1.5.7-1.5 1.5v.8c0 .8.7 1.5 1.5 1.5H12v1.5h1.8z"/>
      </svg>
    ),
    points: [
      "Automação e web scraping",
      "Processamento de dados e microsserviços",
      "Integração com Inteligência Artificial"
    ]
  },
  {
    name: "Docker",
    color: "#2496ED",
    glowColor: "hsla(205, 84%, 54%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M13.98 8.602h-2.115v2.114h2.115V8.602zm-2.861 0H9.004v2.114h2.115V8.602zm-2.862 0H6.143v2.114h2.114V8.602zm-2.862 0H3.28v2.114h2.115V8.602zm5.724-2.862H9.004v2.115h2.115V5.74zm0-2.862H9.004v2.115h2.115V2.878zm2.862 2.862h-2.115v2.115h2.115V5.74zm2.861 0h-2.115v2.115h2.115V5.74zm2.862 2.862h-2.115v2.114h2.115V8.602zm-2.862 0h-2.115v2.114h2.115V8.602zm4.186 2.937c.365-.12.723-.27 1.077-.449-.074.823-.466 1.545-1.078 2.07v1.895c0 .356-.289.646-.646.646H1.646C1.29 15.7 1 15.41 1 15.054V6.29c0-.356.289-.646.646-.646H2.29v5.992c0 .356.289.646.646.646h17.25c.357 0 .646-.29.646-.646V7.472a7.1 7.1 0 0 0 1.258 4.067z"/>
      </svg>
    ),
    points: [
      "Padronização absoluta no deploy",
      "Isolamento de dependências",
      "Ambientes escaláveis em containers"
    ]
  },
  {
    name: "Vue",
    color: "#4FC08D",
    glowColor: "hsla(153, 47%, 53%, 0.15)",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M24 1.5L12 22.2.0 1.5h4.8L12 13.9 19.2 1.5zM17.1 1.5L12 10.3 6.9 1.5h3.4l1.7 2.9 1.7-2.9z"/>
      </svg>
    ),
    points: [
      "Reatividade declarativa e leve",
      "Entregas ágeis e modulares",
      "Arquitetura progressiva otimizada"
    ]
  }
];

export default function LandingPage() {
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  // Initialize Lenis smooth scroll
  useLenisScroll();

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ──────────────────────────────────────────────
         HERO SECTION — Text Reveal + Parallax Orbs
         ────────────────────────────────────────────── */

      const heroWords = heroRef.current?.querySelectorAll(".hero-word");
      if (heroWords) {
        gsap.fromTo(
          heroWords,
          { y: isMobile ? 40 : 80, opacity: 0, rotateX: isMobile ? 0 : -15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: isMobile ? 0.7 : 1,
            stagger: 0.06,
            ease: "power4.out",
            delay: 0.3,
          }
        );
      }

      gsap.fromTo(
        ".hero-subtitle",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.8 }
      );

      gsap.fromTo(
        ".hero-cta-group",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 1.0 }
      );

      if (!isMobile) {
        gsap.fromTo(
          ".scroll-indicator",
          { opacity: 0 },
          { opacity: 1, duration: 1, delay: 1.6 }
        );
      }

      // Parallax on gradient orbs (desktop only for perf)
      if (!isMobile) {
        gsap.to(".hero-orb-1", {
          y: -200,
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".hero-orb-2", {
          y: -120,
          x: 50,
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }


      // Stats counter fade-in
      gsap.fromTo(
        ".hero-stats .stat-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          delay: 1.2,
        }
      );

      // Photo fade-in and float up
      gsap.fromTo(
        ".hero-photo-container",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          delay: 1.2,
        }
      );

      /* ──────────────────────────────────────────────
         MANIFESTO — Scroll Lock / Pinned Section
         ────────────────────────────────────────────── */

      const manifestoTexts =
        manifestoRef.current?.querySelectorAll(".manifesto-text");
      if (manifestoTexts && manifestoTexts.length > 0) {
        const pinDuration = isMobile
          ? manifestoTexts.length * 80
          : manifestoTexts.length * 100;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: manifestoRef.current,
            start: "top top",
            end: `+=${pinDuration}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        manifestoTexts.forEach((text, i) => {
          if (i === 0) {
            tl.to(text, { opacity: 1, y: 0, duration: 0.5 });
            if (i < manifestoTexts.length - 1) {
              tl.to(text, { opacity: 0, y: -30, duration: 0.5 });
            }
          } else {
            tl.fromTo(
              text,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.5 }
            );
            if (i < manifestoTexts.length - 1) {
              tl.to(text, { opacity: 0, y: -30, duration: 0.5 });
            }
          }
        });
      }

      /* ──────────────────────────────────────────────
         SERVICES — Stagger Reveal
         ────────────────────────────────────────────── */

      gsap.fromTo(
        ".services-label",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".services-title",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        ".bento-item",
        { y: isMobile ? 30 : 60, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: isMobile ? 0.08 : 0.1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bento-grid",
            start: "top 85%",
          },
        }
      );

      /* ──────────────────────────────────────────────
         SKILLS & TECH — Progress Bars & Grid Stagger
         ────────────────────────────────────────────── */

      gsap.fromTo(
        ".skills-label",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".skills-title",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 80%",
          },
        }
      );

      // Progress bars
      const progressBars = skillsRef.current?.querySelectorAll(".skill-progress-fill");
      if (progressBars && progressBars.length > 0) {
        gsap.fromTo(
          progressBars,
          { width: "0%" },
          {
            width: (i, el) => el.getAttribute("data-width") || "0%",
            duration: 1.5,
            ease: "power3.out",
            stagger: 0.2,
            scrollTrigger: {
              trigger: skillsRef.current,
              start: "top 75%",
            },
          }
        );
      }

      // Count up animation for percentages
      const skillPercentages = skillsRef.current?.querySelectorAll(".skill-percentage");
      if (skillPercentages && skillPercentages.length > 0) {
        skillPercentages.forEach((percentageEl) => {
          const targetVal = parseInt(percentageEl.getAttribute("data-target") || "0", 10);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: targetVal,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: skillsRef.current,
              start: "top 75%",
            },
            onUpdate: () => {
              percentageEl.textContent = `${Math.floor(obj.val)}%`;
            },
          });
        });
      }

      // Stagger tech cards reveal
      gsap.fromTo(
        ".tech-card",
        { y: isMobile ? 30 : 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: isMobile ? 0.05 : 0.08,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".tech-grid",
            start: "top 85%",
          },
        }
      );

      /* ──────────────────────────────────────────────
         SHOWCASE — Horizontal Scroll (Desktop) / Vertical (Mobile)
         ────────────────────────────────────────────── */

      gsap.fromTo(
        ".showcase-title-area",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: "top 85%",
          },
        }
      );

      // Only enable horizontal scroll on desktop
      if (!isMobile && horizontalRef.current) {
        const panels = gsap.utils.toArray<HTMLElement>(
          horizontalRef.current.querySelectorAll(".panel")
        );

        if (panels.length > 0) {
          gsap.to(panels, {
            xPercent: -100 * (panels.length - 1),
            ease: "none",
            scrollTrigger: {
              trigger: showcaseRef.current?.querySelector(
                ".showcase-scroll-area"
              ),
              pin: true,
              scrub: 1,
              snap: 1 / (panels.length - 1),
              end: () =>
                "+=" +
                (horizontalRef.current?.scrollWidth ||
                  window.innerWidth * panels.length),
              anticipatePin: 1,
            },
          });
        }
      }

      // Mobile: stagger reveal cards vertically
      if (isMobile && horizontalRef.current) {
        gsap.fromTo(
          ".panel .project-card",
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".showcase-scroll-area",
              start: "top 85%",
            },
          }
        );
      }

      /* ──────────────────────────────────────────────
         FINAL CTA — Reveal
         ────────────────────────────────────────────── */

      gsap.fromTo(
        ".cta-profile-badge",
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".cta-final-label",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".cta-final-title",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        ".cta-final-desc",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        ".cta-final-btn",
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 65%",
          },
        }
      );

      gsap.fromTo(
        ".cta-final-note",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          delay: 0.2,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 60%",
          },
        }
      );
    }, mainRef);

    return () => ctx.revert();
  }, [isMobile]);

  /* ──────────────────────────────────────────────
     MAGNETIC BUTTON EFFECT (desktop only)
     ────────────────────────────────────────────── */
  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isMobile) return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    gsap.to(btn, { x, y, duration: 0.3, ease: "power3.out" });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isMobile) return;
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
    });
  };

  /* ──────────────────────────────────────────────
     GLOW CARD EFFECT (desktop only)
     ────────────────────────────────────────────── */
  const handleGlowMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--glow-x", `${x}px`);
    card.style.setProperty("--glow-y", `${y}px`);
  };

  return (
    <div ref={mainRef}>
      {/* ═══════════════════════════════════════════
          NAVIGATION
          ═══════════════════════════════════════════ */}
      <nav className="nav" id="nav-main">
        <div className="container nav__inner">
          <a href="#" className="nav__logo">
            Studio<span>.</span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="nav__links">
            <li>
              <a href="#services">Serviços</a>
            </li>
            <li>
              <a href="#skills">Habilidades</a>
            </li>
            <li>
              <a href="#showcase">Portfólio</a>
            </li>
            <li>
              <a href="#contact">Contato</a>
            </li>
            <li>
              <a
                href="https://wa.me/5548998201160?text=Ol%C3%A1!%20Gostaria%20de%20iniciar%20um%20projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: "0.6rem 1.5rem", fontSize: "0.85rem" }}
              >
                Iniciar Projeto
              </a>
            </li>
          </ul>

          {/* Hamburger Button (mobile only via CSS) */}
          <button
            className={`hamburger ${menuOpen ? "hamburger--open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu de navegação"
            aria-expanded={menuOpen}
            id="hamburger-btn"
          >
            <span className="hamburger__line" />
            <span className="hamburger__line" />
            <span className="hamburger__line" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}
        id="mobile-menu"
      >
        <a href="#services" onClick={closeMenu}>
          Serviços
        </a>
        <a href="#skills" onClick={closeMenu}>
          Habilidades
        </a>
        <a href="#showcase" onClick={closeMenu}>
          Portfólio
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contato
        </a>
        <a 
          href="https://wa.me/5548998201160?text=Ol%C3%A1!%20Gostaria%20de%20iniciar%20um%20projeto." 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-primary" 
          onClick={closeMenu}
        >
          Iniciar Projeto
        </a>
      </div>

      {/* ═══════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════ */}
      <section
        ref={heroRef}
        id="hero"
        className="section"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          paddingTop: "5rem",
          paddingBottom: "2rem",
          position: "relative",
        }}
      >
        {/* Parallax gradient orbs */}
        <div
          className="gradient-orb gradient-orb--purple hero-orb-1"
          style={{ top: "-10%", right: "-5%", opacity: 0.12 }}
          aria-hidden="true"
        />
        <div
          className="gradient-orb gradient-orb--blue hero-orb-2"
          style={{ bottom: "10%", left: "-8%", opacity: 0.1 }}
          aria-hidden="true"
        />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.2fr 0.8fr",
            gap: isMobile ? "2rem" : "4rem",
            alignItems: "center"
          }}>
            <div>
              {/* Label */}
              <div
                className="hero-subtitle"
                style={{ marginBottom: "1.25rem", opacity: 0 }}
              >
                <span className="text-label">✦ Design & Engenharia Digital</span>
              </div>

              {/* Main Headline — each word animated */}
              <h1
                className="heading-display heading-xl"
                style={{
                  marginBottom: "1.25rem",
                  perspective: isMobile ? "none" : "600px",
                }}
              >
                {"Transformamos Marcas em Experiências Digitais"
                  .split(" ")
                  .map((word, i) => (
                    <span
                      key={i}
                      className="hero-word"
                      style={{
                        display: "inline-block",
                        marginRight: "0.3em",
                        opacity: 0,
                      }}
                    >
                      {word === "Experiências" || word === "Digitais" ? (
                        <span
                          style={{
                            background:
                              "linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}
                        >
                          {word}
                        </span>
                      ) : (
                        word
                      )}
                    </span>
                  ))}
              </h1>

              {/* Subtitle */}
              <p
                className="text-body hero-subtitle"
                style={{
                  maxWidth: "560px",
                  marginBottom: "2rem",
                  opacity: 0,
                }}
              >
                Criamos sites e landing pages com design cinematográfico,
                performance extrema e foco em conversão. Cada pixel é uma decisão
                estratégica.
              </p>

              {/* CTA Group */}
              <div
                className="hero-cta-group"
                style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                  alignItems: "center",
                  opacity: 0,
                }}
              >
                <a
                  href="https://wa.me/5548998201160?text=Ol%C3%A1!%20Gostaria%20de%20iniciar%20um%20projeto."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  id="cta-hero-primary"
                  onMouseMove={handleMagneticMove}
                  onMouseLeave={handleMagneticLeave}
                >
                  Iniciar Meu Projeto
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a
                  href="#showcase"
                  className="btn-secondary"
                  id="cta-hero-secondary"
                >
                  Explorar Nosso Trabalho
                </a>
              </div>

              {/* Stats — Authority Signals */}
              <div
                className="hero-stats"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1.5rem",
                  marginTop: "3rem",
                  maxWidth: "500px",
                }}
              >
                {[
                  { number: "50+", label: "Projetos Entregues" },
                  { number: "98%", label: "Clientes Satisfeitos" },
                  { number: "5+", label: "Anos de Experiência" },
                ].map((stat, i) => (
                  <div key={i} className="stat-item" style={{ opacity: 0 }}>
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Circular Profile Image of Lucas */}
            <div 
              className="hero-photo-container"
              style={{ 
                position: "relative", 
                display: "flex", 
                justifyContent: "center", 
                alignItems: "center",
                opacity: 0,
                transform: "translateY(40px)",
                marginTop: isMobile ? "3rem" : "0",
                gridRow: isMobile ? "2" : "auto"
              }}
            >
              {/* Glowing backdrop */}
              <div style={{
                position: "absolute",
                width: isMobile ? "220px" : "320px",
                height: isMobile ? "220px" : "320px",
                borderRadius: "50%",
                background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
                opacity: 0.2,
                filter: "blur(40px)",
                zIndex: 0
              }} />
              
              {/* Circular border frame */}
              <div style={{
                width: isMobile ? "220px" : "320px",
                height: isMobile ? "220px" : "320px",
                borderRadius: "50%",
                border: "4px solid hsla(0, 0%, 100%, 0.08)",
                boxShadow: "0 15px 45px rgba(0, 0, 0, 0.6), 0 0 30px var(--color-accent-glow)",
                overflow: "hidden",
                position: "relative",
                zIndex: 1,
                background: "var(--color-bg-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <img 
                  src="/lucas/lucas-new-1.png" 
                  alt="Lucas Constantino" 
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    transform: "scale(1.2) translateY(5%)",
                    filter: "brightness(1.03) contrast(1.02)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator (hidden on mobile via CSS) */}
        <div
          className="scroll-indicator"
          style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: 0,
          }}
        >
          <span>Scroll</span>
          <div className="scroll-indicator__dot" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MANIFESTO — Scroll Lock / Pinned Section
          ═══════════════════════════════════════════ */}
      <section
        ref={manifestoRef}
        id="manifesto"
        className="section"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          className="gradient-orb gradient-orb--pink"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0.06,
          }}
          aria-hidden="true"
        />

        <div
          className="container"
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
            padding: isMobile ? "0 1.25rem" : undefined,
          }}
        >
          <span
            className="text-label"
            style={{ display: "block", marginBottom: "1.5rem" }}
          >
            ✦ Nossa Filosofia
          </span>

          {/* Stacking manifesto texts — only one visible at a time */}
          <div
            style={{
              position: "relative",
              minHeight: isMobile ? "150px" : "200px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {[
              "Um site bonito sem estratégia é apenas uma vitrine vazia.",
              "Cada animação tem um propósito: guiar o olhar, contar uma história, gerar confiança.",
              "Performance não é detalhe. É a diferença entre converter ou perder um cliente.",
              "Nós não criamos páginas. Criamos máquinas de conversão com alma de obra de arte.",
            ].map((text, i) => (
              <p
                key={i}
                className="heading-display heading-lg manifesto-text"
                style={{
                  position: "absolute",
                  maxWidth: "800px",
                  opacity: i === 0 ? 1 : 0,
                  lineHeight: 1.2,
                  padding: isMobile ? "0 0.25rem" : undefined,
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ═══════════════════════════════════════════
          SERVICES — Bento Grid
          ═══════════════════════════════════════════ */}
      <section
        ref={servicesRef}
        id="services"
        className="section"
        style={{ padding: "8rem 0", position: "relative" }}
      >
        <div className="container">
          <span
            className="text-label services-label"
            style={{ display: "block", marginBottom: "1rem" }}
          >
            ✦ O Que Entregamos
          </span>
          <h2
            className="heading-display heading-lg services-title"
            style={{ maxWidth: "600px", marginBottom: "3rem" }}
          >
            Soluções pensadas para{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              dominar o digital
            </span>
          </h2>

          <div className="bento-grid">
            {/* Card 1 — Large: Landing Pages */}
            <div
              className="glass-card bento-item bento-item--large"
              onMouseMove={handleGlowMove}
              style={{
                background:
                  "linear-gradient(135deg, hsla(250, 40%, 15%, 0.4), var(--color-bg-glass))",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "var(--glow-y, 50%)",
                  left: "var(--glow-x, 50%)",
                  width: "300px",
                  height: "300px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, hsla(250, 90%, 65%, 0.12), transparent 70%)",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                  transition: "opacity 0.3s",
                }}
                aria-hidden="true"
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    fontSize: "2.5rem",
                    marginBottom: "1rem",
                    lineHeight: 1,
                  }}
                >
                  🚀
                </div>
                <h3
                  className="heading-display"
                  style={{ fontSize: isMobile ? "1.25rem" : "1.5rem", marginBottom: "0.75rem" }}
                >
                  Landing Pages de Alta Conversão
                </h3>
                <p className="text-body" style={{ fontSize: "0.95rem" }}>
                  Páginas estratégicas com copy persuasivo, design imersivo e
                  arquitetura focada em uma única ação: converter visitantes em
                  clientes.
                </p>
              </div>
            </div>

            {/* Card 2: Sites Institucionais */}
            <div
              className="glass-card bento-item"
              onMouseMove={handleGlowMove}
              style={{ position: "relative", overflow: "hidden" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "var(--glow-y, 50%)",
                  left: "var(--glow-x, 50%)",
                  width: "250px",
                  height: "250px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, hsla(250, 90%, 65%, 0.1), transparent 70%)",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
                  🏢
                </div>
                <h3
                  className="heading-display"
                  style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}
                >
                  Sites Institucionais
                </h3>
                <p className="text-body" style={{ fontSize: "0.875rem" }}>
                  Presença digital premium que transmite autoridade e
                  profissionalismo para sua marca.
                </p>
              </div>
            </div>

            {/* Card 3: UX/UI Design */}
            <div
              className="glass-card bento-item"
              onMouseMove={handleGlowMove}
              style={{ position: "relative", overflow: "hidden" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "var(--glow-y, 50%)",
                  left: "var(--glow-x, 50%)",
                  width: "250px",
                  height: "250px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, hsla(280, 80%, 60%, 0.1), transparent 70%)",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
                  🎨
                </div>
                <h3
                  className="heading-display"
                  style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}
                >
                  Design UX/UI Premium
                </h3>
                <p className="text-body" style={{ fontSize: "0.875rem" }}>
                  Interfaces que encantam e guiam o usuário com fluidez e
                  inteligência visual.
                </p>
              </div>
            </div>

            {/* Card 4: Performance & SEO */}
            <div
              className="glass-card bento-item"
              onMouseMove={handleGlowMove}
              style={{ position: "relative", overflow: "hidden" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "var(--glow-y, 50%)",
                  left: "var(--glow-x, 50%)",
                  width: "250px",
                  height: "250px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, hsla(210, 80%, 55%, 0.1), transparent 70%)",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
                  ⚡
                </div>
                <h3
                  className="heading-display"
                  style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}
                >
                  Performance & SEO
                </h3>
                <p className="text-body" style={{ fontSize: "0.875rem" }}>
                  Sites ultra-rápidos que carregam em menos de 2 segundos e
                  dominam os resultados do Google.
                </p>
              </div>
            </div>

            {/* Card 5 — Large: Animações & Interatividade */}
            <div
              className="glass-card bento-item bento-item--large"
              onMouseMove={handleGlowMove}
              style={{
                background:
                  "linear-gradient(135deg, hsla(280, 40%, 12%, 0.4), var(--color-bg-glass))",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "var(--glow-y, 50%)",
                  left: "var(--glow-x, 50%)",
                  width: "300px",
                  height: "300px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, hsla(280, 80%, 60%, 0.12), transparent 70%)",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    fontSize: "2.5rem",
                    marginBottom: "1rem",
                    lineHeight: 1,
                  }}
                >
                  ✨
                </div>
                <h3
                  className="heading-display"
                  style={{ fontSize: isMobile ? "1.25rem" : "1.5rem", marginBottom: "0.75rem" }}
                >
                  Animações & Experiências Imersivas
                </h3>
                <p className="text-body" style={{ fontSize: "0.95rem" }}>
                  Scroll cinematográfico, parallax, transições fluidas e
                  micro-interações que prendem a atenção e elevam o nível de
                  sofisticação da sua marca.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ═══════════════════════════════════════════
          STACK & SKILLS SECTION
          ═══════════════════════════════════════════ */}
      <section
        ref={skillsRef}
        id="skills"
        className="section skills-section"
        style={{ padding: "8rem 0", position: "relative" }}
      >
        <div
          className="gradient-orb gradient-orb--blue"
          style={{ top: "10%", right: "-10%", opacity: 0.08 }}
          aria-hidden="true"
        />
        <div
          className="gradient-orb gradient-orb--purple"
          style={{ bottom: "10%", left: "-10%", opacity: 0.06 }}
          aria-hidden="true"
        />

        <div className="container">
          <span
            className="text-label skills-label"
            style={{ display: "block", marginBottom: "1rem", opacity: 0 }}
          >
            ✦ Minha Stack & Habilidades
          </span>
          
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "flex-end", 
            flexWrap: "wrap", 
            gap: "2.5rem", 
            marginBottom: "4.5rem" 
          }}>
            <h2
              className="heading-display heading-lg skills-title"
              style={{ maxWidth: "650px", opacity: 0, margin: 0 }}
            >
              Tecnologias que utilizo para criar{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                sistemas de alta performance
              </span>
            </h2>
            
            {/* General Skills (Frontend / Backend) */}
            <div className="skills-overall-card glass-card" style={{ 
              padding: "2rem", 
              minWidth: isMobile ? "100%" : "400px", 
              flex: isMobile ? "1 1 100%" : "0 1 auto" 
            }}>
              <h3 className="heading-display" style={{ fontSize: "1.25rem", marginBottom: "1.5rem" }}>Habilidades Core</h3>
              
              {/* Frontend Progress Bar */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                  <span style={{ fontWeight: 600, fontSize: "0.95rem" }}>Frontend Developer</span>
                  <span className="skill-percentage" data-target="89" style={{ fontWeight: 700, color: "var(--color-accent-light)" }}>0%</span>
                </div>
                <div className="skill-progress-bg">
                  <div className="skill-progress-fill" data-width="89%" style={{ height: "100%", background: "linear-gradient(90deg, var(--color-accent), var(--color-accent-secondary))", boxShadow: "0 0 12px var(--color-accent)" }} />
                </div>
              </div>

              {/* Backend Progress Bar */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                  <span style={{ fontWeight: 600, fontSize: "0.95rem" }}>Backend Developer</span>
                  <span className="skill-percentage" data-target="78" style={{ fontWeight: 700, color: "var(--color-accent-secondary)" }}>0%</span>
                </div>
                <div className="skill-progress-bg">
                  <div className="skill-progress-fill" data-width="78%" style={{ height: "100%", background: "linear-gradient(90deg, var(--color-accent-secondary), #00d2ff)", boxShadow: "0 0 12px var(--color-accent-secondary)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Languages Grid */}
          <div className="tech-grid">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="tech-card glass-card"
                onMouseMove={handleGlowMove}
                style={{
                  "--card-glow-color": tech.color,
                  "--card-glow-bg": tech.glowColor,
                } as React.CSSProperties}
              >
                {/* Tech card shine */}
                <div
                  style={{
                    position: "absolute",
                    top: "var(--glow-y, 50%)",
                    left: "var(--glow-x, 50%)",
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${tech.color}15, transparent 70%)`,
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "none",
                  }}
                  aria-hidden="true"
                />

                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div className="tech-icon-wrapper" style={{ color: tech.color, width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {tech.icon}
                  </div>
                  <h3 className="heading-display" style={{ fontSize: "1.2rem", margin: 0 }}>{tech.name}</h3>
                </div>

                <div className="tech-points" style={{ borderTop: "1px solid var(--color-border-subtle)", paddingTop: "0.75rem" }}>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {tech.points.map((point, i) => (
                      <li key={i} style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.5rem", lineHeight: "1.4" }}>
                        <span style={{ color: tech.color, marginTop: "-2px" }}>•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ═══════════════════════════════════════════
          SHOWCASE — Horizontal Scroll (Desktop) / Vertical Stack (Mobile)
          ═══════════════════════════════════════════ */}
      <section ref={showcaseRef} id="showcase" className="section">
        {/* Title Area */}
        <div
          className="showcase-title-area"
          style={{ padding: isMobile ? "4rem 0 2rem" : "6rem 0 3rem" }}
        >
          <div className="container">
            <span
              className="text-label"
              style={{ display: "block", marginBottom: "1rem" }}
            >
              ✦ Nosso Trabalho
            </span>
            <h2
              className="heading-display heading-lg"
              style={{ maxWidth: "550px" }}
            >
              Projetos que{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                falam por si
              </span>
            </h2>
          </div>
        </div>

        {/* Scroll Area — horizontal on desktop, vertical on mobile */}
        <div className="showcase-scroll-area">
          <div ref={horizontalRef} className="horizontal-scroll-container">
            {[
              {
                title: "Prosul Proteção Veicular",
                tag: "Site Institucional · Proteção Veicular",
                url: "https://prosulprotecaoveicular.com.br/",
                thumbnail: "/showcase/prosul.png",
                gradient:
                  "linear-gradient(135deg, hsl(200, 50%, 12%), hsl(220, 20%, 8%))",
              },
              {
                title: "Vibe Copier",
                tag: "Landing Page · Vendas Low Ticket",
                url: "https://vibecopier.vercel.app/",
                thumbnail: "/showcase/vibecopier.png",
                gradient:
                  "linear-gradient(135deg, hsl(330, 45%, 15%), hsl(220, 20%, 8%))",
              },
              {
                title: "Le Blanc Tubarão",
                tag: "Página de Eventos · Salão de Festas",
                url: "https://leblanctubarao.vercel.app/",
                thumbnail: "/showcase/leblanctubarao.png",
                gradient:
                  "linear-gradient(135deg, hsl(45, 30%, 12%), hsl(220, 20%, 8%))",
              },
              {
                title: "Guinchinhos do Gustavo",
                tag: "SaaS Dashboard · Gerenciamento de Guinchos",
                url: "https://guinchinhos-do-gustavo.vercel.app/",
                thumbnail: "/showcase/guinchinhos.png",
                gradient:
                  "linear-gradient(135deg, hsl(160, 40%, 12%), hsl(220, 20%, 8%))",
              },
            ].map((project, i) => (
              <div key={i} className="panel">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card"
                  style={{ display: "block", background: project.gradient, cursor: "pointer" }}
                >
                  {/* Abstract visual — geometric patterns (desktop only) */}
                  {!isMobile && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0.08,
                    }}
                    aria-hidden="true"
                  >
                    <div
                      style={{
                        width: "300px",
                        height: "300px",
                        border: "1px solid white",
                        borderRadius: "50%",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        width: "200px",
                        height: "200px",
                        border: "1px solid white",
                        borderRadius: "16px",
                        transform: "rotate(45deg)",
                      }}
                    />
                  </div>
                  )}

                  {/* Mockup illustration */}
                  <div
                    style={{
                      position: isMobile ? "relative" : "absolute",
                      top: isMobile ? "0" : "15%",
                      left: isMobile ? "0" : "50%",
                      transform: isMobile ? "none" : "translateX(-50%)",
                      width: isMobile ? "100%" : "70%",
                      height: isMobile ? "auto" : "60%",
                      aspectRatio: isMobile ? "16/9" : undefined,
                      flex: isMobile ? "1 1 auto" : undefined,
                      borderRadius: isMobile ? "0" : "12px",
                      background: "hsla(0, 0%, 100%, 0.03)",
                      border: isMobile ? "none" : "1px solid hsla(0, 0%, 100%, 0.06)",
                      backdropFilter: "blur(4px)",
                      overflow: "hidden",
                    }}
                  >
                    {/* Browser bar */}
                    <div
                      style={{
                        height: isMobile ? "24px" : "32px",
                        borderBottom: "1px solid hsla(0, 0%, 100%, 0.06)",
                        display: "flex",
                        alignItems: "center",
                        padding: "0 12px",
                        gap: "6px",
                        background: "hsla(0, 0%, 100%, 0.02)",
                      }}
                    >
                      <div
                        style={{
                          width: isMobile ? "6px" : "8px",
                          height: isMobile ? "6px" : "8px",
                          borderRadius: "50%",
                          background: "hsl(0, 60%, 50%)",
                        }}
                      />
                      <div
                        style={{
                          width: isMobile ? "6px" : "8px",
                          height: isMobile ? "6px" : "8px",
                          borderRadius: "50%",
                          background: "hsl(45, 60%, 50%)",
                        }}
                      />
                      <div
                        style={{
                          width: isMobile ? "6px" : "8px",
                          height: isMobile ? "6px" : "8px",
                          borderRadius: "50%",
                          background: "hsl(120, 40%, 45%)",
                        }}
                      />
                    </div>
                    {/* Live Website Preview Thumbnail */}
                    <div
                      style={{
                        width: "100%",
                        height: isMobile ? "calc(100% - 24px)" : "calc(100% - 32px)",
                        backgroundImage: `url(${project.thumbnail})`,
                        backgroundSize: "cover",
                        backgroundPosition: "top center",
                      }}
                    />
                  </div>

                  <div className="project-card__overlay">
                    <p className="project-card__tag">{project.tag}</p>
                    <h3 className="project-card__title">{project.title}</h3>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ═══════════════════════════════════════════
          FINAL CTA
          ═══════════════════════════════════════════ */}
      <section
        ref={ctaRef}
        id="contact"
        className="section"
        style={{
          padding: isMobile ? "6rem 0 4rem" : "10rem 0 6rem",
          position: "relative",
          textAlign: "center",
        }}
      >
        <div
          className="gradient-orb gradient-orb--purple"
          style={{
            top: "30%",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: 0.08,
            width: isMobile ? "400px" : "800px",
            height: isMobile ? "400px" : "800px",
          }}
          aria-hidden="true"
        />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          {/* Circular profile badge (Larger version) */}
          <div 
            className="cta-profile-badge"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "1.5rem",
              background: "hsla(0, 0%, 100%, 0.03)",
              border: "1px solid hsla(0, 0%, 100%, 0.06)",
              padding: "1rem 2.5rem 1rem 1rem",
              borderRadius: "60px",
              marginBottom: "2rem",
              opacity: 0,
              transform: "scale(0.9)",
              backdropFilter: "blur(8px)"
            }}
          >
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2px solid var(--color-accent)",
              background: "var(--color-bg-secondary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <img 
                src="/lucas/lucas-new-1.png" 
                alt="Lucas Constantino" 
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  transform: "scale(1.2) translateY(2px)"
                }}
              />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 700, fontSize: "1.25rem", color: "var(--color-text-primary)", marginBottom: "0.25rem" }}>Lucas Constantino</div>
              <div style={{ fontSize: "0.95rem", color: "var(--color-accent-light)", fontWeight: 500 }}>Disponível para projetos</div>
            </div>
          </div>

          <span
            className="text-label cta-final-label"
            style={{ display: "block", marginBottom: "1.25rem" }}
          >
            ✦ Próximo Passo
          </span>

          <h2
            className="heading-display heading-xl cta-final-title"
            style={{ maxWidth: "750px", margin: "0 auto 1.25rem" }}
          >
            Pronto para{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              transformar
            </span>{" "}
            sua presença digital?
          </h2>

          <p
            className="text-body cta-final-desc"
            style={{
              maxWidth: "520px",
              margin: "0 auto 2rem",
            }}
          >
            Conte-nos sobre seu projeto e descubra como podemos criar uma
            experiência digital que realmente gera resultados.
          </p>

          <div className="cta-final-btn">
            <a
              href="https://wa.me/5548998201160?text=Ol%C3%A1!%20Gostaria%20de%20iniciar%20um%20projeto."
              className="btn-primary"
              id="cta-final-primary"
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              style={{
                fontSize: isMobile ? "1rem" : "1.125rem",
                padding: isMobile ? "1rem 2rem" : "1.125rem 2.75rem",
              }}
            >
              Agendar Sessão Estratégica
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <p
            className="cta-final-note"
            style={{
              marginTop: "2rem",
              fontSize: "0.8rem",
              color: "var(--color-text-tertiary)",
              fontStyle: "italic",
              opacity: 0,
              padding: isMobile ? "0 1rem" : undefined,
            }}
          >
            Aceitamos um número limitado de projetos por mês para garantir
            qualidade e atenção excepcionais.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════ */}
      <footer className="footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Studio Digital. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
