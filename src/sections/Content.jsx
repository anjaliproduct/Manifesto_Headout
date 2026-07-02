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

function ContentBullet({ title, description }) {
  return (
    <article className="content-bullet">
      <h4>{title}</h4>
      <p>{description}</p>
    </article>
  );
}

export default function Content() {
  return (
    <section className="section section--content" id="content">
      <div className="section__inner content-sections">
        <section className="content-subsection" data-animate="fade-up">
          <h2>Headout's mission</h2>
          <p>
            What excites me about Headout isn't just helping people book experiences. It's designing
            confidence throughout an inherently uncertain journey. From discovering something
            meaningful, to booking it effortlessly, to enjoying it in an unfamiliar place, every
            interaction has the potential to make the real world feel a little more accessible.
          </p>
          <p>I’d love to contribute to its mission.</p>
        </section>

        <section className="content-subsection" data-animate="fade-up">
          <h2>Two reasons why should consider me</h2>
          <div className="content-pointer">
            <h3>I'm baised towards action</h3>
            <div className="content-bullet-list" data-animate="stagger">
              {actionBullets.map((bullet) => (
                <ContentBullet
                  key={bullet.title}
                  title={bullet.title}
                  description={bullet.description}
                />
              ))}
            </div>
          </div>

          <div className="content-pointer">
            <h3>I think in systems</h3>
            <p>
              The last 2+ years in Atomicwork & zluri have been about simplifying complexity,
              designing for scale, and reasoning through difficult product problems. That experience
              has shaped how I approach design: visual decisions should improve understanding,
              interactions should feel intentional, and good craft should strengthen usability; not sit
              on top of it.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}
