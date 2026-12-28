import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MACRO_IMAGE =
  'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?auto=format&fit=crop&w=1200&q=85';

const STATEMENT_WORDS = [
  'Born',
  'between',
  'the',
  'stone',
  'arcades',
  'of',
  'Paris',
  'and',
  'the',
  'sunlit',
  'heights',
  'of',
  'Algiers,',
  'ORÉA',
  'MAISON',
  'acquires,',
  'restores,',
  'and',
  'circulates',
  'heirloom',
  'gold',
  'and',
  'certified',
  'diamonds',
  'with',
  'museum',
  'discipline.',
];

const ManifestoChapter = () => {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Progressive word-by-word contrast reveal synced to scroll
      gsap.fromTo(
        '.manifesto-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifesto-statement',
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true,
          },
        }
      );

      // Floating macro jewelry frame gentle parallax
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { y: 36 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" ref={sectionRef} className="manifesto-chapter">
      <div className="container">
        <div className="manifesto-header-row">
          <span className="mono-label accent-emerald">
            CHAPTER 01 — THE MANIFESTO
          </span>
          <span className="mono-label two-tone-muted">
            ESTABLISHED IN TWO CAPITALS
          </span>
        </div>

        <div className="manifesto-grid">
          <p className="manifesto-statement">
            {STATEMENT_WORDS.map((word, idx) => (
              <span key={idx} className="manifesto-word">
                {word}{' '}
              </span>
            ))}
          </p>

          <div ref={frameRef} className="manifesto-visual-col">
            <div className="manifesto-img-frame">
              <img
                src={MACRO_IMAGE}
                alt="Gold diamond ring draped on ivory silk"
                loading="lazy"
              />
              <div className="manifesto-seal">
                <span className="mono-label">XRF · GIA · COSC</span>
                <span className="mono-label seal-gold">VERIFIED</span>
              </div>
            </div>
            <div className="manifesto-mini-stats">
              <div>
                <div className="mini-stat-num tabular">18K / 950</div>
                <span className="mono-label two-tone-muted">Gold &amp; Platinum</span>
              </div>
              <div>
                <div className="mini-stat-num tabular">100%</div>
                <span className="mono-label two-tone-muted">Conflict-Free</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManifestoChapter;
