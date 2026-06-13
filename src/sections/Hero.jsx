import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useMaskSettings } from '../../constants';
import ComingSoon from "./ComingSoon"

const Hero = () => {
  const { initialMaskPos, initialMaskSize, maskPos, maskSize } = useMaskSettings();

  useGSAP(() => {
    gsap.set('.mask-wrapper', {
      maskPosition: initialMaskPos,
      maskSize: initialMaskSize,
    });

    gsap.set('.mask-logo', { marginTop: '-100vh', opacity: 0 });

    gsap.set('.entrance-message', { marginTop: '0vh' });
    
    // Set initial states for Coming Soon elements
    gsap.set('.entrance-logo', { opacity: 0, scale: 0.85 });
    gsap.set('.text-wrapper', { opacity: 0, y: 30 });
    gsap.set('.entrance-badges', { opacity: 0, y: 20 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        scrub: 2.5,
        end: '+=200%',
        pin: true,
      }
    })

    tl
      .to('.fade-out', { opacity: 0, ease: 'power1.inOut' })
      .to('.scale-out', { scale: 1, ease: 'power1.inOut' })
      .to('.mask-wrapper', { maskSize, ease: 'power1.inOut' }, '<')
      .to('.mask-wrapper', { opacity: 0 })
      .to('.overlay-logo', { opacity: 1 }, '<')
      .to('.overlay-logo', { opacity: 0 })
      .to('.entrance-message', { duration: 1, ease: 'power1.inOut', maskImage: 'radial-gradient(circle at 50% 0vh, black 50%, transparent 100%)' }, '<')
      .to('.entrance-logo', { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      .to('.text-wrapper', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6')
      .to('.entrance-badges', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6');
  });

  return (
    <section className="hero-section">
      <div className="size-full mask-wrapper">
        <img src={import.meta.env.BASE_URL + "images/hero-bg.webp"} alt="background" className="scale-out" />
        <img src={import.meta.env.BASE_URL + "images/hero-text.webp"} alt="hero-logo" className="title-logo fade-out" />
        <img  src={import.meta.env.BASE_URL + "images/watch-trailer.png"} alt="trailer" className="trailer-logo fade-out" />
        <div className="play-img fade-out">
          <img src={import.meta.env.BASE_URL + "images/play.png"} alt="play" className="w-7 ml-1" />
        </div>
      </div>

      <div>
        <img src={import.meta.env.BASE_URL + "images/big-hero-text.svg"} alt="logo" className="size-full object-cover mask-logo" />
      </div>

      <div className="fake-logo-wrapper">
        <img src={import.meta.env.BASE_URL + "images/big-hero-text.svg"} className="overlay-logo" />
      </div>

      <ComingSoon />
    </section>
  )
}

export default Hero