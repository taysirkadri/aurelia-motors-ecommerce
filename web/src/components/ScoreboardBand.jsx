import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const METRICS = [
  {
    index: '01',
    target: 1482,
    prefix: '+',
    suffix: '',
    label: 'Pieces Curated',
    note: 'Archival & contemporary jewelry inspected across our two salons since inception.',
    accent: false,
  },
  {
    index: '02',
    target: 96,
    prefix: '+',
    suffix: '',
    label: 'Verified Artisans',
    note: 'Independent gemologists, master setters, and horologists certifying provenance.',
    accent: true,
  },
  {
    index: '03',
    target: 4280,
    prefix: '',
    suffix: 'ct',
    label: 'Carats Authenticated',
    note: 'Conflict-free diamonds and natural gemstones graded to strict GIA standards.',
    accent: false,
  },
  {
    index: '04',
    target: 2,
    prefix: '0',
    suffix: '',
    label: 'Global Ateliers',
    note: 'Private viewing suites operating daily in Place Vendôme, Paris & Hydra, Algiers.',
    accent: false,
  },
];

const useCountUp = (target, active, duration = 1250) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    let frameId;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, duration]);

  return value;
};

const ScoreboardCell = ({ item, active }) => {
  const count = useCountUp(item.target, active);
  const formatted = count.toLocaleString('en-US');

  return (
    <div className="scoreboard-cell vault-cell">
      <div className="scoreboard-index">[{item.index}]</div>
      <div>
        <div
          className={`scoreboard-figure tabular ${
            item.accent ? 'is-gold' : ''
          }`}
        >
          {item.prefix}
          {formatted}
          {item.suffix}
        </div>
        <h3 className="scoreboard-title">{item.label}</h3>
        <p className="scoreboard-note">{item.note}</p>
      </div>
    </div>
  );
};

const ScoreboardBand = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let ctx;
    if (!prefersReduced) {
      ctx = gsap.context(() => {
        gsap.from('.draw-rule-gold', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.1,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 78%',
          },
        });
      }, ref);
    }

    return () => {
      observer.disconnect();
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section id="scoreboard" ref={ref} className="scoreboard-vault">
      <div className="container">
        <div className="section-header-row vault-header-row">
          <div>
            <div className="mono-label gold-label" style={{ marginBottom: '0.65rem' }}>
              CHAPTER 02 — TRANSPARENCY IN FIGURES
            </div>
            <h2 className="section-heading vault-heading">
              <span className="vault-muted">MAISON</span> SCOREBOARD
            </h2>
          </div>
          <ArrowUpRight className="section-arrow-gold" size={42} strokeWidth={1.3} />
        </div>

        <div className="draw-rule-gold" />

        <div className="scoreboard-grid vault-grid">
          {METRICS.map((item) => (
            <ScoreboardCell key={item.index} item={item} active={visible} />
          ))}
        </div>

        <p className="scoreboard-closer vault-closer">
          Every stone carries an origin dossier. Every gold hallmark is verified
          by XRF assay. Every timepiece is pressure-tested and timed across six
          positions before entering the ORÉA Vault.
        </p>
      </div>
    </section>
  );
};

export default ScoreboardBand;
