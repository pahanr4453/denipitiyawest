
import { useEffect, useMemo, useState } from "react";

type Season = "winter" | "new-year" | "avurudu" | "vesak" | "none";

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  symbol: string;
}

function getSeason(): Season {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  if (month === 12) return "winter";
  if (month === 1 && day === 1) return "new-year";
  if (month === 4) return "avurudu";
  if (month === 5) return "vesak";

  return "none";
}

function makeParticles(count: number, symbols: string[]): Particle[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 8 + Math.random() * 15,
    size: 6 + Math.random() * 8,
    opacity: 0.35 + Math.random() * 0.65,
    symbol: symbols[Math.floor(Math.random() * symbols.length)],
  }));
}

export default function SeasonalEffects() {
  const [season, setSeason] = useState<Season>(getSeason);
  const [newYearExpired, setNewYearExpired] = useState(false);

  // Automatically check the date
  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeason(getSeason());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // January 1 effect: automatically disappear after 90 seconds
  useEffect(() => {
    if (season !== "new-year") return;

    setNewYearExpired(false);

    const timeout = window.setTimeout(() => {
      setNewYearExpired(true);
    }, 90 * 1000);

    return () => window.clearTimeout(timeout);
  }, [season]);

  // Update seasonal CSS attribute
  useEffect(() => {
    const activeSeason =
      season === "new-year" && newYearExpired ? "none" : season;

    document.documentElement.dataset.season = activeSeason;

    return () => {
      delete document.documentElement.dataset.season;
    };
  }, [season, newYearExpired]);

  const particles = useMemo(() => {
    if (season === "new-year" && newYearExpired) return [];

    switch (season) {
      case "winter":
        return makeParticles(180, ["❄", "❅", "❆"]);

      case "new-year":
        return makeParticles(65, ["✦", "✧", "✨", "★"]);

      case "avurudu":
        return makeParticles(45, ["🌸", "🌼", "✿", "❀"]);

      case "vesak":
        return makeParticles(55, ["✦", "✧", "●", "✨"]);

      default:
        return [];
    }
  }, [season, newYearExpired]);

  if (season === "none" || (season === "new-year" && newYearExpired)) {
    return null;
  }

  const particleClass = {
    winter: "snow-particle",
    "new-year": "gold-particle",
    avurudu: "flower-particle",
    vesak: "vesak-particle",
  }[season];

  return (
    <div className="seasonal-effects" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={`${season}-${particle.id}`}
          className={`seasonal-particle ${particleClass}`}
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            fontSize: `${particle.size}px`,
            opacity: particle.opacity,
          }}
        >
          {particle.symbol}
        </span>
      ))}
    </div>
  );
}
