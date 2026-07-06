import onboardImage from '../Onboard.png';

export default function Onboard() {
  return (
    <section className="section section--onboard" id="onboard">
      <div className="section__inner onboard-visual" data-animate="fade-up">
        <img src={onboardImage} alt="" />
        <p>I'm ready to do my life's best work.</p>
      </div>
    </section>
  );
}
