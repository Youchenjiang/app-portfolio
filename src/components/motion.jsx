import React, { useEffect } from 'react';

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Text that appears one character at a time. Screen readers get the whole text from the parent's label. */
export function Letters({ text }) {
  let index = 0;
  return text.split(' ').map((word, i) => (
    <React.Fragment key={word}>
      {i > 0 && ' '}
      <span className="word" aria-hidden="true">
        {[...word].map((letter) => {
          index += 1;
          return <span key={index} className="letter" style={{ '--i': index }}>{letter}</span>;
        })}
      </span>
    </React.Fragment>
  ));
}

/** Adds .seen to every .reveal element the first time it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('seen');
      observer.unobserve(target);
    }), { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

/** Tilts a picture towards the pointer. */
export const tilt = {
  onPointerMove: ({ currentTarget, clientX, clientY, pointerType }) => {
    if (pointerType !== 'mouse' || prefersStill()) return;
    const box = currentTarget.getBoundingClientRect();
    const x = (clientX - box.left) / box.width;
    const y = (clientY - box.top) / box.height;
    currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 9}deg`);
    currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 11}deg`);
    currentTarget.style.setProperty('--shine-x', `${x * 100}%`);
    currentTarget.style.setProperty('--shine-y', `${y * 100}%`);
  },
  onPointerLeave: ({ currentTarget }) => {
    currentTarget.style.setProperty('--tilt-x', '0deg');
    currentTarget.style.setProperty('--tilt-y', '0deg');
  },
};
