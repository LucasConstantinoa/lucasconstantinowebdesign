"use client";

import { useState, useEffect } from "react";

export default function CountdownTimer({ 
  targetDate,
  title = "Vagas limitadas" 
}: { 
  targetDate: Date;
  title?: string;
}) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();
      let timeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }

      return timeLeft;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) return null;

  return (
    <div style={{
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "0.5rem",
      padding: "1rem 1.5rem",
      backgroundColor: "rgba(255, 255, 255, 0.03)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "1rem",
      backdropFilter: "blur(10px)",
      marginBottom: "2rem"
    }}>
      <span style={{
        fontSize: "0.75rem",
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        color: "var(--color-accent-secondary)",
        fontWeight: 600,
      }}>
        {title}
      </span>
      <div style={{
        display: "flex",
        gap: "1rem",
        alignItems: "center"
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-mono)" }}>
            {timeLeft.days.toString().padStart(2, '0')}
          </span>
          <span style={{ fontSize: "0.65rem", color: "var(--color-text-muted)", marginTop: "0.25rem", textTransform: "uppercase" }}>Dias</span>
        </div>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "1.5rem", lineHeight: 1, marginTop: "-1rem" }}>:</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-mono)" }}>
            {timeLeft.hours.toString().padStart(2, '0')}
          </span>
          <span style={{ fontSize: "0.65rem", color: "var(--color-text-muted)", marginTop: "0.25rem", textTransform: "uppercase" }}>Horas</span>
        </div>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "1.5rem", lineHeight: 1, marginTop: "-1rem" }}>:</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-mono)" }}>
            {timeLeft.minutes.toString().padStart(2, '0')}
          </span>
          <span style={{ fontSize: "0.65rem", color: "var(--color-text-muted)", marginTop: "0.25rem", textTransform: "uppercase" }}>Min</span>
        </div>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "1.5rem", lineHeight: 1, marginTop: "-1rem" }}>:</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}>
            {timeLeft.seconds.toString().padStart(2, '0')}
          </span>
          <span style={{ fontSize: "0.65rem", color: "var(--color-text-muted)", marginTop: "0.25rem", textTransform: "uppercase" }}>Seg</span>
        </div>
      </div>
    </div>
  );
}
