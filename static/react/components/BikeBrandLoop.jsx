import React from 'react';
import LogoLoop from './LogoLoop.jsx';

const BIKE_BRANDS = [
  {
    src: '/static/brand-logos/ktm.svg',
    alt: 'KTM',
    title: 'KTM',
    href: '/bikes?make=KTM',
    spa: true,
    hoverColor: '#ff6600',
  },
  {
    src: '/static/brand-logos/triumph.svg',
    alt: 'Triumph',
    title: 'Triumph',
    href: '/bikes?make=Triumph',
    spa: true,
    hoverColor: '#e2e8f0',
  },
  {
    src: '/static/brand-logos/royal-enfield.svg',
    alt: 'Royal Enfield',
    title: 'Royal Enfield',
    href: '/bikes?make=Royal%20Enfield',
    spa: true,
    hoverColor: '#f59e0b',
  },
  {
    src: '/static/brand-logos/yamaha.svg',
    alt: 'Yamaha',
    title: 'Yamaha',
    href: '/bikes?make=Yamaha',
    spa: true,
    hoverColor: '#3b82f6',
  },
  {
    src: '/static/brand-logos/ducati.svg',
    alt: 'Ducati',
    title: 'Ducati',
    href: '/bikes?make=Ducati',
    spa: true,
    hoverColor: '#ef4444',
  },
  {
    src: '/static/brand-logos/kawasaki.svg',
    alt: 'Kawasaki',
    title: 'Kawasaki',
    href: '/bikes?make=Kawasaki',
    spa: true,
    hoverColor: '#22c55e',
  },
  {
    src: '/static/brand-logos/bmw.svg',
    alt: 'BMW Motorrad',
    title: 'BMW Motorrad',
    href: '/bikes?make=BMW',
    spa: true,
    hoverColor: '#38bdf8',
  },
  {
    src: '/static/brand-logos/honda.svg',
    alt: 'Honda',
    title: 'Honda',
    href: '/bikes?make=Honda',
    spa: true,
    hoverColor: '#f87171',
  },
  {
    src: '/static/brand-logos/suzuki.svg',
    alt: 'Suzuki',
    title: 'Suzuki',
    href: '/bikes?make=Suzuki',
    spa: true,
    hoverColor: '#60a5fa',
  },
  {
    src: '/static/brand-logos/aprilia.svg',
    alt: 'Aprilia',
    title: 'Aprilia',
    href: '/bikes?make=Aprilia',
    spa: true,
    hoverColor: '#fb7185',
  },
];

export default function BikeBrandLoop() {
  return (
    <div className="brand-loop-strip" aria-label="Featured motorcycle marques">
      <div className="brand-loop-header">
        <span className="eyebrow-label">
          <span className="status-dot" />
          Marques &amp; Engineering Partners
        </span>
        <span className="small-text muted">Select any brand to filter verified motorcycles</span>
      </div>
      <LogoLoop
        logos={BIKE_BRANDS}
        speed={75}
        direction="left"
        logoHeight={38}
        gap={56}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutWidth={0.12}
        muted={0.22}
        labels="hover"
        ariaLabel="Motorcycle brand loop"
      />
    </div>
  );
}
