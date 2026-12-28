import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { openDrawer } from '../store/slices/uiSlice';

gsap.registerPlugin(ScrollTrigger);

// Verified high-resolution macro diamond jewelry photography
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=85';

const HeroManifesto = () => {
  const dispatch = useDispatch();
  const heroRef = useRef(null);
  const bgImgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Editorial line-by-line clip-path mask reveal
      gsap.from('.hero-reveal-line', {
        yPercent: 105,
        opacity: 0,
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.12,
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-fade-in', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        delay: 0.35,
        ease: 'power3.out',
        stagger: 0.1,
        clearProps: 'transform,opacity',
      });

      // Subtle scroll parallax on atmospheric hero image
      if (bgImgRef.current) {
        gsap.to(bgImgRef.current, {
          yPercent: 14,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToVault = () => {
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" ref={heroRef} className="hero-cinema">
      {/* Full-bleed atmospheric macro jewelry backdrop with parallax */}
      <div className="hero-backdrop" aria-hidden="true">
        <img
          ref={bgImgRef}
          src={HERO_IMAGE}
          alt=""
          className="hero-backdrop-img"
        />
        <div className="hero-scrim" />
      </div>

      <div className="container hero-cinema-inner">
        <div className="hero-statement-wrap">
          <h1 className="hero-monumental">
            <span className="reveal-mask">
              <span className="hero-reveal-line">ORÉA IS NOT JEWELRY</span>
            </span>
            <span className="reveal-mask">
              <span className="hero-reveal-line hero-serif-line">you wear.</span>
            </span>
            <span className="reveal-mask">
              <span className="hero-reveal-line">IT IS LEGACY</span>
            </span>
            <span className="reveal-mask">
              <span className="hero-reveal-line hero-serif-line gold-italic">
                you hold.
              </span>
            </span>
          </h1>

          <div className="hero-bottom-bar hero-fade-in">
            <div className="hero-callout-block">
              <span className="hero-callout-dot" />
              <p className="hero-callout-copy">
                BUY · CONSIGN · AUTHENTICATE
                <br />
                GIA &amp; COSC CERTIFIED ARCHIVE
                <br />
                DIRECT FROM PRIVATE VAULTS
              </p>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-gold magnetic-btn"
                onClick={scrollToVault}
              >
                <span>Explore Vault</span>
                <ArrowDownRight size={15} />
              </button>
              <button
                type="button"
                className="btn-glass-light magnetic-btn"
                onClick={() => dispatch(openDrawer('sell'))}
              >
                <span>Sell a Piece</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <a
          href="#manifesto"
          className="scroll-cue hero-fade-in"
          aria-label="Scroll to Manifesto"
        >
          <span className="mono-label">Scroll</span>
          <span className="scroll-cue-line" />
        </a>
      </div>
    </section>
  );
};

export default HeroManifesto;
