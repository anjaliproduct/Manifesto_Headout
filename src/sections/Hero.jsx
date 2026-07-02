import leftHeroImage from '../LEFT.png';
import rightHeroImage from '../RIGHT.png';

export default function Hero() {
  return (
    <section className="section section--dark section--hero">
      <img className="hero-side-image hero-side-image--left" src={leftHeroImage} alt="" aria-hidden="true" />
      <img className="hero-side-image hero-side-image--right" src={rightHeroImage} alt="" aria-hidden="true" />
      <div className="section__inner center-content hero-copy" data-animate="fade-up">
        <blockquote>
          Being at Headout feels like the next coherent chapter of my life.
        </blockquote>
        <p>- Anjali Singh</p>
      </div>
    </section>
  );
}
