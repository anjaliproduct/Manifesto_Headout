import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyDesignTokens } from './styles/designSystem.js';
import Hero from './sections/Hero.jsx';
import Introduction from './sections/Introduction.jsx';
import WhyHeadout from './sections/WhyHeadout.jsx';
import Content from './sections/Content.jsx';
import Onboard from './sections/Onboard.jsx';
import Footer from './sections/Footer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    applyDesignTokens();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-animate="fade-up"]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 42 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 82%',
            },
          },
        );
      });

      gsap.utils.toArray('[data-animate="stagger"]').forEach((group) => {
        gsap.fromTo(
          group.children,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: group,
              start: 'top 78%',
            },
          },
        );
      });

      const introWords = gsap.utils.toArray('[data-intro-word]');
      const introParallaxItems = gsap.utils.toArray('[data-intro-parallax-x]');

      introParallaxItems.forEach((element) => {
        const xDistance = Number(element.dataset.introParallaxX) || 120;
        const yDistance = Number(element.dataset.introParallaxY) || 260;

        gsap.fromTo(
          element,
          {
            x: xDistance * -0.45,
            y: yDistance * 0.5,
            rotate: -5,
          },
          {
            x: xDistance * 0.55,
            y: yDistance * -0.65,
            rotate: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('.section--intro') || element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      if (introWords.length) {
        gsap.to(introWords, {
          color: '#444444',
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.section--intro',
            start: 'top 65%',
            end: 'bottom 45%',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray('[data-why-parallax-x]').forEach((element) => {
        const xDistance = Number(element.dataset.whyParallaxX) || 100;
        const yDistance = Number(element.dataset.whyParallaxY) || 180;

        gsap.fromTo(
          element,
          {
            x: xDistance * -0.35,
            y: yDistance * 0.35,
            rotate: -4,
          },
          {
            x: xDistance * 0.45,
            y: yDistance * -0.45,
            rotate: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('.section--why') || element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        const distance = Number(element.dataset.parallax) || 80;

        gsap.fromTo(
          element,
          { y: distance * 0.45 },
          {
            y: distance * -0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('section') || element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });
    });

    return () => context.revert();
  }, []);

  return (
    <main>
      <Hero />
      <Introduction />
      <WhyHeadout />
      <Content />
      <Onboard />
      <Footer />
    </main>
  );
}
