import { useEffect, useState } from 'react';
import templateImage from '../Template.png';
import pattroImage from '../Pattro 2.png';

const actionBullets = [
  {
    title: 'Created an internal Tool',
    description:
      'Built an ai-assisted reusable design-to-development handoff template that documents user journeys and improves design-engineering alignment.',
  },
  {
    title: 'Shipped an indie Android app',
    description:
      'Took Pattro from problem discovery to production with Claude as my development partner. This app helps people reflect on their spending patterns rather than simply track expenses.',
  },
  {
    title: 'Designed, built & deployed my portfolio',
    description:
      'Built my portfolio from scratch using Claude, React, Vite, Tailwind CSS, GSAP, and Vercel; maintaining clean architecture, reusable components, responsive layouts, and debugging throughout development.',
  },
];

const previewAssets = {
  template: {
    label: 'Template',
    image: templateImage,
    alt: 'Preview of the reusable design-to-development template',
  },
  pattro: {
    label: 'Pattro',
    image: pattroImage,
    alt: 'Preview of the Pattro app',
  },
};

export default function Content() {
  const [preview, setPreview] = useState(null);
  const [modalAsset, setModalAsset] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalAsset(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPreview = (key, event) => {
    setPreview({
      ...previewAssets[key],
      key,
      x: event.clientX,
      y: event.clientY,
    });
  };
  const openPreviewFromElement = (key, element) => {
    const rect = element.getBoundingClientRect();

    setPreview({
      ...previewAssets[key],
      key,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };
  const movePreview = (key, event) => {
    setPreview((currentPreview) =>
      currentPreview
        ? {
            ...previewAssets[key],
            key,
            x: event.clientX,
            y: event.clientY,
          }
        : currentPreview,
    );
  };
  const closePreview = () => setPreview(null);
  const openModal = (key) => setModalAsset(previewAssets[key]);
  const closeModal = () => setModalAsset(null);

  const renderActionDescription = (description) => {
    if (description.toLowerCase().includes('template')) {
      return (
        <>
          Built an ai-assisted reusable design-to-development handoff{' '}
          <button
            type="button"
            className="content-inline-word"
            onMouseEnter={(event) => openPreview('template', event)}
            onMouseMove={(event) => movePreview('template', event)}
            onMouseLeave={closePreview}
            onFocus={(event) => openPreviewFromElement('template', event.currentTarget)}
            onBlur={closePreview}
            onClick={() => openModal('template')}
          >
            Template
          </button>{' '}
          that documents user journeys and improves design-engineering alignment.
        </>
      );
    }

    if (description.includes('Pattro')) {
      return (
        <>
          Took{' '}
          <button
            type="button"
            className="content-inline-word"
            onMouseEnter={(event) => openPreview('pattro', event)}
            onMouseMove={(event) => movePreview('pattro', event)}
            onMouseLeave={closePreview}
            onFocus={(event) => openPreviewFromElement('pattro', event.currentTarget)}
            onBlur={closePreview}
            onClick={() => openModal('pattro')}
          >
            Pattro
          </button>{' '}
          from problem discovery to production with Claude as my development partner. This app
          helps people reflect on their spending patterns rather than simply track expenses.
        </>
      );
    }

    if (description.includes('portfolio')) {
      return (
        <>
          Built my{' '}
          <a
            className="content-link"
            href="https://anjali-human.vercel.app/"
            target="_blank"
            rel="noreferrer noopener"
          >
            Portfolio
          </a>{' '}
          from scratch using Claude, React, Vite, Tailwind CSS, GSAP, and Vercel; maintaining
          clean architecture, reusable components, responsive layouts, and debugging throughout
          development.
        </>
      );
    }

    return description;
  };

  return (
    <section className="section section--content" id="content">
      <div className="section__inner content-sections">
        <section className="content-subsection" data-animate="fade-up">
          <h2>3 Reasons why you should consider me</h2>
          <div className="content-pointer">
            <h3><span className="content-pointer__index">1.</span> I believe in Headout's mission</h3>
            <p>
              What excites me about Headout isn't just helping people book experiences. It's
              designing confidence throughout an inherently uncertain journey. From discovering
              something meaningful, to booking it effortlessly, to enjoying it in an unfamiliar
              place, every interaction has the potential to make the real world feel a little more
              accessible.
            </p>
            <p>I’d love to contribute to its mission.</p>
          </div>

          <div className="content-pointer">
            <h3><span className="content-pointer__index">2.</span> I'm baised towards action</h3>
            <ul className="content-bullet-list" data-animate="stagger">
              {actionBullets.map((bullet) => (
                <li key={bullet.title} className="content-bullet">
                  <h4>{bullet.title}</h4>
                  <p>{renderActionDescription(bullet.description)}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="content-pointer">
            <h3><span className="content-pointer__index">3.</span> I think in systems</h3>
            <p>
              The last 2+ years in{' '}
              <a
                className="content-link"
                href="https://www.atomicwork.com/"
                target="_blank"
                rel="noreferrer noopener"
              >
                Atomicwork
              </a>{' '}
              &{' '}
              <a
                className="content-link"
                href="https://www.zluri.com/"
                target="_blank"
                rel="noreferrer noopener"
              >
                Zluri
              </a>{' '}
              have been about simplifying complexity, designing for scale, and reasoning through
              difficult product problems. That experience has shaped how I approach design: visual
              decisions should improve understanding, interactions should feel intentional, and good
              craft should strengthen usability; not sit on top of it.
            </p>
          </div>
        </section>

        {preview ? (
          <div
            className={`content-preview content-preview--${preview.key}`}
            style={{ left: preview.x, top: preview.y }}
          >
            <img src={preview.image} alt={preview.alt} />
          </div>
        ) : null}

        {modalAsset ? (
          <div className="content-modal" role="dialog" aria-modal="true" aria-label={modalAsset.label}>
            <button type="button" className="content-modal__backdrop" onClick={closeModal} aria-label="Close preview" />
            <div className="content-modal__panel">
              <button type="button" className="content-modal__close" onClick={closeModal} aria-label="Close preview">
                ×
              </button>
              <img src={modalAsset.image} alt={modalAsset.alt} />
              <span>{modalAsset.label}</span>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
