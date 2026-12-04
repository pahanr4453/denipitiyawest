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
      count: 120,
      symbols: ["❄", "❅", "❆"],
      minSize: 10,
      maxSize: 22,
      minDuration: 7,
      maxDuration: 15,
    },
    "new-year": {
      count: 60,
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
  const [season] = useState<Season>(() => getSeason());
  const [visible, setVisible] = useState(true);

  const particles = useMemo(
    () => createParticles(season),
    [season]
  );

  useEffect(() => {
    if (season === "none") return;

    // ALL seasonal effects disappear after 90 seconds
    const timeout = window.setTimeout(() => {
      setVisible(false);
    }, 90 * 1000);

    return () => window.clearTimeout(timeout);
  }, [season]);

  if (!visible || season === "none") {
    return null;
  }

  const particleClass: Record<Season, string> = {
    winter: "christmas-snow",
    "new-year": "newyear-particle",
    avurudu: "april-particle",
    vesak: "vesak-glow",
    none: "",
  };

  return (
    <>
      <style>{`
        .seasonal-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 50;
        }
        .seasonal-particle {
          position: fixed;
          top: -10vh;
          user-select: none;
          pointer-events: none;
          animation-name: seasonal-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes seasonal-fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
          }
        }
      `}</style>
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
    </>
  );
}
