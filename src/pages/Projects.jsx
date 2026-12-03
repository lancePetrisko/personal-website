import { useMemo } from 'react';
import FlexCarousel from '../components/FlexCarousel.jsx';
import { projects } from '../data.js';

export default function Projects() {
  const items = useMemo(
    () => projects.map((p) => ({ src: p.image, alt: p.alt, title: p.title, subtitle: p.tech?.[0] })),
    [],
  );

  return (
    <section className="page projects">
      <div className="section-head">
        <p className="eyebrow">01 — work</p>
        <h2>Projects</h2>
      </div>
      <div className="projects-carousel">
        <FlexCarousel
          items={items}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={12}
          squeeze={0.2}
          focusOnClick
          captions
          captureWheel={false}
        />
      </div>
    </section>
  );
}
