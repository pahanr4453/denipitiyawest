
import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Season = 'christmas' | 'newyear' | 'avurudu' | 'vesak' | null;

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
  opacity: number;
}

function getSeason(month: number): Season {
  switch (month) {
    case 11:
      return 'christmas';
    case 0:
      return 'newyear';
    case 3:
      return 'avurudu';
    case 4:
      return 'vesak';
    default:
      return null;
  }
}

function makeParticles(count: number, seed: number): Particle[] {
  return Array.from({ length: count }, (_, index) => {
    const value = Math.sin((index + 1) * seed) * 10000;
    const random = value - Math.floor(value);

    const value2 = Math.sin((index + 1) * (seed + 17)) * 10000;
    const random2 = value2 - Math.floor(value2);

    const value3 = Math.sin((index + 1) * (seed + 43)) * 10000;
    const random3 = value3 - Math.floor(value3);

    return {
      id: index,
      left: random * 100,
      delay: random2 * 9,
      duration: 7 + random3 * 12,
      size: 3 + random * 5,
      drift: -45 + random2 * 90,
      opacity: 0.35 + random3 * 0.55,
    };
  });
}

export default function SeasonalEffects() {
  const prefersReducedMotion = useReducedMotion();

  const [season, setSeason] = useState<Season>(() =>
    getSeason(new Date().getMonth())
  );

  useEffect(() => {
    const updateSeason = () => {
      setSeason(getSeason(new Date().getMonth()));
    };

    updateSeason();

    // Re-check periodically so an open page updates when the month changes.
    const interval = window.setInterval(updateSeason, 60 * 60 * 1000);

    return () => window.clearInterval(interval);
  }, []);

  const snow = useMemo(() => makeParticles(65, 12), []);
  const gold = useMemo(() => makeParticles(32, 23), []);
  const flowers = useMemo(() => makeParticles(28, 34), []);
  const lanterns = useMemo(() => makeParticles(20, 45), []);

  if (!season) return null;

  const particles =
    season === 'christmas'
      ? snow
      : season === 'newyear'
        ? gold
        : season === 'avurudu'
          ? flowers
          : lanterns;

  const symbols =
    season === 'avurudu'
      ? ['✿', '❀', '✾', '🌸']
      : season === 'vesak'
        ? ['✦', '✧', '·']
        : [];

  return (
    <div
      className={`seasonal-overlay seasonal-${season}`}
      aria-hidden="true"
    >
      {season === 'christmas' && (
        <>
          <div className="seasonal-winter-glow" />
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="seasonal-particle snow-particle"
              style={{
                left: `${particle.left}%`,
                width: particle.size,
                height: particle.size,
                opacity: particle.opacity,
              }}
              initial={{ y: '-8vh', x: 0 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.45 }
                  : {
                      y: '108vh',
                      x: [0, particle.drift * 0.45, particle.drift],
                      rotate: [0, 180, 360],
                    }
              }
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </>
      )}

      {season === 'newyear' && (
        <>
          <div className="seasonal-gold-glow" />
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="seasonal-particle gold-particle"
              style={{
                left: `${particle.left}%`,
                width: particle.size,
                height: particle.size,
              }}
              initial={{ y: '105vh', opacity: 0 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.35 }
                  : {
                      y: '-10vh',
                      opacity: [0, particle.opacity, 0],
                      x: [0, particle.drift],
                      scale: [0.6, 1.2, 0.7],
                    }
              }
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </>
      )}

      {season === 'avurudu' && (
        <>
          <div className="seasonal-avurudu-glow" />
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="seasonal-particle flower-particle"
              style={{
                left: `${particle.left}%`,
                fontSize: `${particle.size + 8}px`,
              }}
              initial={{ y: '-8vh', rotate: 0, opacity: 0 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.35 }
                  : {
                      y: '108vh',
                      x: [0, particle.drift],
                      rotate: [0, 180, 360],
                      opacity: [0, particle.opacity, 0],
                    }
              }
              transition={{
                duration: particle.duration + 4,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {symbols[particle.id % symbols.length]}
            </motion.span>
          ))}
        </>
      )}

      {season === 'vesak' && (
        <>
          <div className="seasonal-vesak-glow" />
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="seasonal-particle vesak-particle"
              style={{
                left: `${particle.left}%`,
                width: particle.size * 2,
                height: particle.size * 2,
              }}
              initial={{ y: '105vh', opacity: 0, scale: 0.5 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.3 }
                  : {
                      y: '-10vh',
                      x: [0, particle.drift],
                      opacity: [0, particle.opacity, 0],
                      scale: [0.5, 1.4, 0.7],
                    }
              }
              transition={{
                duration: particle.duration + 5,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}
