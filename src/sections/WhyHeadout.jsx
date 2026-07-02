import mountainClimb from '../Mountain_Climb.svg';

export default function WhyHeadout() {
  return (
    <section className="section section--dark section--why">
      <div className="section__inner why-layout">
        <div className="why-copy" data-animate="fade-up">
          <h2>Why headout, why now?</h2>
          <p>
            Three years ago, before I even started my product design journey, Headout was one of the
            companies I wanted to work at. My career naturally took me through B2B SaaS and AI, and
            I'm grateful for everything I learned there. But travel is the domain I want to build in
            long term. It's a space where emotion, storytelling, and real-world experiences intersect,
            and I can't think of a better place to contribute than Headout.
          </p>
        </div>
        <div className="illustration-space" aria-hidden="true">
          <img src={mountainClimb} alt="" />
        </div>
      </div>
    </section>
  );
}
