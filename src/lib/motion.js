import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { animation } from './content.js';

gsap.registerPlugin(ScrollTrigger);
let cleanup;

function animateEmbers(canvas) {
  const pen = canvas.getContext('2d');
  if (!pen) return () => {};
  let width;
  let height;
  let active = false;
  let frame = 0;
  let last = 0;
  const reducedData = navigator.connection?.saveData;
  if (reducedData) return () => {};
  const particles = Array.from({ length: animation.emberCount }, () => ({
    x: .44 + Math.random() * .59, y: Math.random(), radius: .4 + Math.random() * 1.2,
    speed: 11 + Math.random() * 24, phase: Math.random() * 8,
  }));
  const resize = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  });
  resize.observe(canvas);
  function paint(now) {
    frame = 0;
    if (!active || document.hidden) return;
    if (width && height) {
      const delta = last ? Math.min(now - last, 40) / 1000 : 0;
      pen.clearRect(0, 0, width, height);
      particles.forEach(particle => {
        particle.y -= particle.speed * delta / height;
        if (particle.y < -.08) particle.y = 1.05;
        const x = particle.x * width + Math.sin(now / 1800 + particle.phase) * 13;
        const glow = Math.max(0, Math.sin(particle.y * Math.PI)) * (.15 + .45 * Math.abs(Math.sin(now / 440 + particle.phase)));
        pen.fillStyle = `rgba(247, 129, 62, ${glow})`;
        pen.beginPath();
        pen.arc(x, particle.y * height, particle.radius, 0, Math.PI * 2);
        pen.fill();
      });
    }
    last = now;
    frame = requestAnimationFrame(paint);
  }
  function wake() {
    if (active && !document.hidden && !frame) {
      last = 0;
      frame = requestAnimationFrame(paint);
    }
  }
  const observer = new IntersectionObserver(entries => {
    active = entries[0].isIntersecting;
    wake();
  });
  observer.observe(canvas);
  document.addEventListener('visibilitychange', wake);
  return () => {
    active = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    document.removeEventListener('visibilitychange', wake);
    pen.clearRect(0, 0, width || 0, height || 0);
  };
}

export function start() {
  if (cleanup) return;
  const hero = document.querySelector('.hero');
  const lenis = new Lenis({ duration: animation.smoothSeconds, syncTouch: false, stopInertiaOnNavigate: true });
  const tick = time => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);

  const motion = gsap.context(() => {
    if (hero) {
      gsap.fromTo('.hero-title span', { yPercent: 70 }, { yPercent: 0, duration: .86, ease: 'power3.out' });
      gsap.fromTo('.hero-tagline', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .72, delay: .12, ease: 'power2.out', clearProps: 'clipPath' });
      gsap.to('.hero-plate', {
        yPercent: animation.heroParallax,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
    }
    for (const frame of document.querySelectorAll('.media-reveal')) {
      if (frame.getBoundingClientRect().top < innerHeight * .86) continue;
      gsap.fromTo(frame, { clipPath: 'inset(0 0 18% 0)' }, {
        clipPath: 'inset(0 0 0% 0)', duration: animation.revealSeconds, ease: 'power3.out',
        scrollTrigger: { trigger: frame, start: 'top 91%', once: true },
      });
      gsap.fromTo(frame.querySelector('img'), { yPercent: -4, scale: 1.04 }, {
        yPercent: 4, scale: 1.08, ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }
  });
  const canvas = document.querySelector('.embers');
  const stopEmbers = canvas ? animateEmbers(canvas) : () => {};
  cleanup = () => {
    stopEmbers();
    motion.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

export function stop() {
  cleanup?.();
  cleanup = undefined;
}
