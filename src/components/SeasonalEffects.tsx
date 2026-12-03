
import { useEffect, useMemo, useState } from "react";

type Season = "winter" | "new-year" | "avurudu" | "vesak" | "none";

interface Particle {
  id: number;
  symbol: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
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

function createParticles(season: Season): Particle[] {
  if (season === "none") return [];

  const settings = {
    winter: {
      count: 180,
      symbols: ["❄", "❅", "❆"],
      minSize: 10,
      maxSize: 22,
      minDuration: 7,
      maxDuration: 17,
    },
    "new-year": {
      count: 65,
      symbols: ["✦", "✧", "✨", "★"],
      minSize: 10,
      maxSize: 20,
      minDuration: 5,
      maxDuration: 11,
    },
    avurudu: {
      count: 45,
      symbols: ["🌸", "🌼", "✿", "❀"],
      minSize: 15,
      maxSize: 25,
      minDuration: 7,
      maxDuration: 14,
    },
    vesak: {
      count: 55,
      symbols: ["✦", "✧", "●", "✨"],
      minSize: 12,
      maxSize: 23,
      minDuration: 5,
      maxDuration: 12,
    },
  }[season];

  return Array.from({ length: settings.count }, (_, index) => ({
    id: index,
    symbol:
      settings.symbols[
        Math.floor(Math.random() * settings.symbols.length)
      ],
    left: Math.random() * 100,
    size:
      settings.minSize +
      Math.random() * (settings.maxSize - settings.minSize),
    duration:
      settings.minDuration +
      Math.random() * (settings.maxDuration - settings.minDuration),
    delay: Math.random() * -20,
    opacity: 0.45 + Math.random() * 0.55,
  }));
}

export default function SeasonalEffects() {
  const [season, setSeason] = useState<Season>(() => getSeason());
  const [newYearExpired, setNewYearExpired] = useState(false);

  const particles = useMemo(
    () => createParticles(season),
    [season]
  );

  // Check date changes
  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeason(getSeason());
    }, 60000);

    return () => window.clearInterval(interval);
  }, []);

  // New Year effect disappears after 90 seconds
  useEffect(() => {
    if (season !== "new-year") {
      setNewYearExpired(false);
      return;
    }

    setNewYearExpired(false);

    const timeout = window.setTimeout(() => {
      setNewYearExpired(true);
    }, 90 * 1000);

    return () => window.clearTimeout(timeout);
  }, [season]);

  if (season === "none") return null;

  if (season === "new-year" && newYearExpired) return null;

  const particleClass = {
    winter: "christmas-snow",
    "new-year": "newyear-particle",
    avurudu: "april-particle",
    vesak: "vesak-glow",
    none: "",
  }[season];

  return (
    <div className="seasonal-overlay" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`seasonal-particle ${particleClass}`}
          style={{
            left: `${particle.left}%`,
            fontSize: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            opacity: particle.opacity,
          }}
        >
          {particle.symbol}
        </span>
      ))}
    </div>
  );
}
