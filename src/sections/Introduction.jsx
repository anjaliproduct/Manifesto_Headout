import blob from '../blob.png';
import flower from '../Flower.png';
import locationThree from '../Location 3.svg';

const introParallaxImages = [
  { src: blob, className: 'intro-parallax__item--blob', x: 120, y: 260 },
  { src: flower, className: 'intro-parallax__item--flower', x: -140, y: 320 },
  { src: locationThree, className: 'intro-parallax__item--location-three', x: 180, y: 280 },
];

const introBodyCopy =
  "Stoked that you're hiring for the Product Designer role. I've already applied, but wanted to tilt the odds in my favour a little. If putting together a one-page manifesto helps me get your attention amidst the thousands of other talented people applying, then so be it.";

export default function Introduction() {
  return (
    <section className="section section--dark section--intro">
      <div className="intro-parallax" aria-hidden="true">
        {introParallaxImages.map((image) => (
          <img
            className={`intro-parallax__item ${image.className}`}
            src={image.src}
            alt=""
            data-intro-parallax-x={image.x}
            data-intro-parallax-y={image.y}
            key={image.className}
          />
        ))}
      </div>
      <div className="section__inner center-content intro-copy" data-animate="fade-up">
        <p className="intro-copy__greeting">Hi team,</p>
        <p className="intro-highlight-copy" aria-label={introBodyCopy}>
          {introBodyCopy.split(' ').map((word, index) => (
            <span data-intro-word key={`${word}-${index}`}>
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
