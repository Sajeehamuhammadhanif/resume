import { gsap } from 'gsap';

export const safeGsapFrom = (selector, vars, delay = 0) => {
  setTimeout(() => {
    const element = typeof selector === 'string'
      ? document.querySelector(selector)
      : selector?.current || selector;

    if (!element) return;

    gsap.fromTo(
      element,
      { ...vars },
      {
        ...vars,
        clearProps: 'all',
      }
    );
  }, delay);
};

export const safeGsapTo = (selector, vars, delay = 0) => {
  setTimeout(() => {
    const element = typeof selector === 'string'
      ? document.querySelector(selector)
      : selector?.current || selector;

    if (!element) return;

    gsap.to(element, {
      ...vars,
      clearProps: 'all',
    });
  }, delay);
};

export const glitchEffect = (element) => {
  if (!element) return;

  gsap.to(element, {
    duration: 0.1,
    x: () => gsap.utils.random(-3, 3),
    y: () => gsap.utils.random(-2, 2),
    repeat: 2,
    yoyo: true,
    onComplete: () => {
      gsap.set(element, { x: 0, y: 0, clearProps: 'all' });
    }
  });
};
