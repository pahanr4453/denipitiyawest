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
  if (month === 11) return 'christmas';
  if (month === 0) return 'newyear';
  if (month === 3) return 'avurudu';
  if (month === 4) return 'vesak';
  return null;
}

function makeParticles(count: number, seed: number): Particle[] {
  return Array.from({ length: count }, (_, index) => {
    const pseudoRandom = (offset: number) => {
      const value = Math.sin((index + 1) * (seed + offset)) * 10000;
      return value - Math.floor(value);
    };

    return {
      id: index,
      left: pseudoRandom(0) * 100,
      delay: pseudoRandom(17) * 9,
      duration: 7 + pseudoRandom(43) * 12,
      size: 2.5 + pseudoRandom(0) * 5.5,
      drift: -45 + pseudoRandom(17) * 90,
      opacity: 0.42 + pseudoRandom(43) * 0.5,
    };
  });
}

export default function SeasonalEffects() {
  const prefersReducedMotion = useReducedMotion();
  const [season, setSeason] = useState<Season>(() => getSeason(new Date().getMonth()));

  useEffect(() => {
    const updateSeason = () => setSeason(getSeason(new Date().getMonth()));
    updateSeason();

    // Recheck periodically so a page left open across a month boundary updates.
    const interval = window.setInterval(updateSeason, 60 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('season-christmas', season === 'christmas');
    return () => document.documentElement.classList.remove('season-christmas');
  }, [season]);

  const snow = useMemo(() => makeParticles(125, 12), []);
  const gold = useMemo(() => makeParticles(32, 23), []);
  const flowers = useMemo(() => makeParticles(28, 34), []);
  const lanterns = useMemo(() => makeParticles(20, 45), []);

  if (!season) return null;

  const particles =
    season === 'christmas' ? snow :
    season === 'newyear' ? gold :
    season === 'avurudu' ? flowers : lanterns;

  const symbols = ['✿❄', '❀', '✾', '🌸'];

  return (
    <div className={`seasonal-overlay seasonal-${season}`} aria-hidden="true">
      {season === 'christmas' && (
        <>
          <div className="seasonal-winter-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className={`seasonal-particle snow-particle ${p.id % 4 === 0 ? 'snowflake-particle' : ''}`}
              style={{ left: `${p.left}%`, width: p.size, height: p.size, opacity: p.opacity, fontSize: `${p.size + 7}px` }}
              initial={{ y: '-8vh', x: 0 }}
              animate={prefersReducedMotion ? { opacity: 0.45 } : {
                y: '108vh',
                x: [0, p.drift * 0.45, p.drift],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            >
              {p.id % 4 === 0 ? '❄' : ''}
            </motion.span>
          ))}
        </>
      )}

      {season === 'newyear' && (
        <>
          <div className="seasonal-gold-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="seasonal-particle gold-particle"
              style={{ left: `${p.left}%`, width: p.size, height: p.size }}
              initial={{ y: '105vh', opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 0.35 } : {
                y: '-10vh',
                opacity: [0, p.opacity, 0],
                x: [0, p.drift],
                scale: [0.6, 1.2, 0.7],
              }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </>
      )}

      {season === 'avurudu' && (
        <>
          <div className="seasonal-avurudu-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="seasonal-particle flower-particle"
              style={{ left: `${p.left}%`, fontSize: `${p.size + 8}px` }}
              initial={{ y: '-8vh', rotate: 0, opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 0.35 } : {
                y: '108vh',
                x: [0, p.drift],
                rotate: [0, 180, 360],
                opacity: [0, p.opacity, 0],
              }}
              transition={{ duration: p.duration + 4, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            >
              {symbols[p.id % symbols.length]}
            </motion.span>
          ))}
        </>
      )}

      {season === 'vesak' && (
        <>
          <div className="seasonal-vesak-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="seasonal-particle vesak-particle"
              style={{ left: `${p.left}%`, width: p.size * 2, height: p.size * 2 }}
              initial={{ y: '105vh', opacity: 0, scale: 0.5 }}
              animate={prefersReducedMotion ? { opacity: 0.3 } : {
                y: '-10vh',
                x: [0, p.drift],
                opacity: [0, p.opacity, 0],
                scale: [0.5, 1.4, 0.7],
              }}
              transition={{ duration: p.duration + 5, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </>
      )}
    </div>
  );
}

function getSeason(month: number): Season {
  if (month === 11) return 'christmas';
  if (month === 0) return 'newyear';
  if (month === 3) return 'avurudu';
  if (month === 4) return 'vesak';
  return null;
}

function makeParticles(count: number, seed: number): Particle[] {
  return Array.from({ length: count }, (_, index) => {
    const pseudoRandom = (offset: number) => {
      const value = Math.sin((index + 1) * (seed + offset)) * 10000;
      return value - Math.floor(value);
    };

    return {
      id: index,
      left: pseudoRandom(0) * 100,
      delay: pseudoRandom(17) * 9,
      duration: 7 + pseudoRandom(43) * 12,
      size: 2.5 + pseudoRandom(0) * 5.5,
      drift: -45 + pseudoRandom(17) * 90,
      opacity: 0.42 + pseudoRandom(43) * 0.5,
    };
  });
}

export default function SeasonalEffects() {
  const prefersReducedMotion = useReducedMotion();
  const [season, setSeason] = useState<Season>(() => getSeason(new Date().getMonth()));

  useEffect(() => {
    const updateSeason = () => setSeason(getSeason(new Date().getMonth()));
    updateSeason();

    // Recheck periodically so a page left open across a month boundary updates.
    const interval = window.setInterval(updateSeason, 60 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('season-christmas', season === 'christmas');
    return () => document.documentElement.classList.remove('season-christmas');
  }, [season]);

  const snow = useMemo(() => makeParticles(100, 12), []);
  const gold = useMemo(() => makeParticles(32, 23), []);
  const flowers = useMemo(() => makeParticles(28, 34), []);
  const lanterns = useMemo(() => makeParticles(20, 45), []);

  if (!season) return null;

  const particles =
    season === 'christmas' ? snow :
    season === 'newyear' ? gold :
    season === 'avurudu' ? flowers : lanterns;

  const symbols = ['❀', '❀', '✾', '🌸'];

  return (
    <div className={`seasonal-overlay seasonal-${season}`} aria-hidden="true">
      {season === 'christmas' && (
        <>
          <div className="seasonal-winter-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className={`seasonal-particle snow-particle ${p.id % 4 === 0 ? 'snowflake-particle' : ''}`}
              style={{ left: `${p.left}%`, width: p.size, height: p.size, opacity: p.opacity, fontSize: `${p.size +5}px` }}
              initial={{ y: '-8vh', x: 0 }}
              animate={prefersReducedMotion ? { opacity: 0.45 } : {
                y: '108vh',
                x: [0, p.drift * 0.45, p.drift],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            >
              {p.id % 4 === 0 ? '.' : ''}
            </motion.span>
          ))}
        </>
      )}

      {season === 'newyear' && (
        <>
          <div className="seasonal-gold-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="seasonal-particle gold-particle"
              style={{ left: `${p.left}%`, width: p.size, height: p.size }}
              initial={{ y: '105vh', opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 0.35 } : {
                y: '-10vh',
                opacity: [0, p.opacity, 0],
                x: [0, p.drift],
                scale: [0.6, 1.2, 0.7],
              }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </>
      )}

      {season === 'avurudu' && (
        <>
          <div className="seasonal-avurudu-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="seasonal-particle flower-particle"
              style={{ left: `${p.left}%`, fontSize: `${p.size + 8}px` }}
              initial={{ y: '-8vh', rotate: 0, opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 0.35 } : {
                y: '108vh',
                x: [0, p.drift],
                rotate: [0, 180, 360],
                opacity: [0, p.opacity, 0],
              }}
              transition={{ duration: p.duration + 4, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            >
              {symbols[p.id % symbols.length]}
            </motion.span>
          ))}
        </>
      )}

      {season === 'vesak' && (
        <>
          <div className="seasonal-vesak-glow" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="seasonal-particle vesak-particle"
              style={{ left: `${p.left}%`, width: p.size * 2, height: p.size * 2 }}
              initial={{ y: '105vh', opacity: 0, scale: 0.5 }}
              animate={prefersReducedMotion ? { opacity: 0.3 } : {
                y: '-10vh',
                x: [0, p.drift],
                opacity: [0, p.opacity, 0],
                scale: [0.5, 1.4, 0.7],
              }}
              transition={{ duration: p.duration + 5, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </>
      )}
    </div>
  );
}
