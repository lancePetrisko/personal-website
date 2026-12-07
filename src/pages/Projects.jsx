import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { projects } from '../data.js';

export default function Projects() {
  const { hash } = useLocation();
  const target = hash.slice(1);

  useEffect(() => {
    if (!target) return;
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [target]);

  return (
    <section className="page projects">
      <div className="section-head">
        <p className="eyebrow">01 — work</p>
        <h2>Projects</h2>
      </div>
      <div className="project-grid">
        {projects.map((p, i) => {
          const id = `project-${i + 1}`;
          const hasLink = p.link && p.link !== '#';
          const Tag = hasLink ? 'a' : 'div';
          const linkProps = hasLink
            ? { href: p.link, target: p.link.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' }
            : {};
          return (
            <Tag
              key={p.title}
              id={id}
              className={`project-card${hasLink ? ' is-link' : ''}${target === id ? ' is-target' : ''}`}
              {...linkProps}>
              <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}{hasLink && <span className="arrow" aria-hidden="true">↗</span>}</h3>
              <p>{p.description}</p>
              <ul className="tags">
                {p.tech.map(t => <li key={t}>{t}</li>)}
              </ul>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}
