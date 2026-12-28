import React from 'react';

/**
 * Tactile heavyweight cotton-paper film grain overlay.
 * Pure SVG turbulence filter — zero network cost, pointer-events: none.
 */
const AtelierGrain = () => (
  <div className="atelier-grain" aria-hidden="true">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <filter id="oreaPaperGrain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#oreaPaperGrain)" />
    </svg>
  </div>
);

export default AtelierGrain;
