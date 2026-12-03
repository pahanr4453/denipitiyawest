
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
  const settings = {
    winter: {
      count: 100,
      symbols: ["❄", "❅", "❆"],
      minSize: 10,
      maxSize: 20,
      minDuration: 7,
      maxDuration: 15,
    },
    "new-year": {
      count: 50,
      symbols: ["✦", "✧", "✨", "★"],
      minSize: 10,
      maxSize: 20,
      minDuration: 5,
      maxDuration: 11,
    },
    avurudu: {
      count: 40,
      symbols: ["🌸", "🌼", "✿", "❀"],
      minSize: 15,
      maxSize: 25,
      minDuration: 7,
      maxDuration: 14,
    },
    vesak: {
      count: 45,
      symbols: ["✦", "✧", "●", "✨"],
      minSize: 12,
      maxSize: 22,
      minDuration: 5,
      maxDuration: 12,
    },
    none: {
      count: 0,
      symbols: [],
      minSize: 0,
      maxSize: 0,
      minDuration: 0,
      maxDuration: 0,
    },
  }[season];

  return Array.from({ length: settings.count }, (_, id) => ({
    id,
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
    delay: Math.random() * -15,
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

  // Check the date every minute
  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeason(getSeason());
    }, 60000);

    return () => window.clearInterval(interval);
  }, []);

  // January 1 effect: hide after 90 seconds
  useEffect(() => {
    if (season !== "new-year") return;

    setNewYearExpired(false);

    const timeout = window.setTimeout(() => {
      setNewYearExpired(true);
    }, 90000);

    return () => window.clearTimeout(timeout);
  }, [season]);

  if (season === "none") return null;

  if (season === "new-year" && newYearExpired) return null;

  const particleClass: Record<Season, string> = {
    winter: "christmas-snow",
    "new-year": "newyear-particle",
    avurudu: "april-particle",
    vesak: "vesak-glow",
    none: "",
  };

  return (
    <div className="seasonal-overlay" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`seasonal-particle ${particleClass[season]}`}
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
