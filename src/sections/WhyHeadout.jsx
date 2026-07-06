import climbImage from '../Climb.png';
import blob from '../blob.png';
import flower from '../Flower.png';

const whyParallaxImages = [
  { src: blob, className: 'why-parallax__item--blob-large', x: 120, y: 180 },
  { src: flower, className: 'why-parallax__item--flower', x: -80, y: 220 },
  { src: blob, className: 'why-parallax__item--blob-small', x: 160, y: -180 },
];

export default function WhyHeadout() {
  return (
    <section className="section section--why">
      <div className="why-parallax" aria-hidden="true">
        {whyParallaxImages.map((image) => (
          <img
            className={`why-parallax__item ${image.className}`}
            src={image.src}
            alt=""
            data-why-parallax-x={image.x}
            data-why-parallax-y={image.y}
            key={image.className}
          />
        ))}
      </div>
      <div className="section__inner why-layout">
        <div className="why-copy">
          <h2>Why headout, why now?</h2>
          <p>
            Three years ago, before I even started my product design journey, Headout was one of the
            companies that stood out to me. My path through B2B SaaS and AI taught me a lot, but
            travel is the domain where I want to build for the long term. It's a space where emotion,
            storytelling, and real-world experiences intersect, and I can't think of a better place to
            contribute than Headout.
          </p>
        </div>
        <div className="illustration-space" aria-hidden="true">
          <img src={climbImage} alt="" />
        </div>
      </div>
    </section>
  );
}
