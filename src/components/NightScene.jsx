import React, { useEffect, useRef, useState } from 'react';

const GROUND = '#0c1f2b'; // same as --ground, so the hills run into the page

// Fixed seed: the trees and stars are scattered, but the same on every visit.
let seed = 11;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const gradient = (id, stops) => `<linearGradient id="${id}" x2="0" y2="1">${stops
  .map(([offset, color, opacity = 1]) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`)
  .join('')}</linearGradient>`;

const glow = (id, color, opacity) => `<radialGradient id="${id}">
  <stop stop-color="${color}" stop-opacity="${opacity}"/>
  <stop offset=".4" stop-color="${color}" stop-opacity="${opacity * 0.35}"/>
  <stop offset="1" stop-color="${color}" stop-opacity="0"/>
</radialGradient>`;

/** A pine: bare trunk with nine soft tufts that get smaller towards the top. */
function pine(x, y, height, trunk, fill) {
  const lean = (random() - 0.5) * height * 0.08;
  const half = height * 0.017;
  let svg = `<path d="M${x - half} ${y}Q${x} ${y - height * 0.5} ${x + lean} ${y - height * 0.94}Q${x + half * 0.6} ${y - height * 0.5} ${x + half} ${y}Z" fill="${trunk}"/>`;
  for (let i = 0; i < 9; i += 1) {
    const k = i / 8;
    const w = height * (0.19 - 0.135 * k) * (0.85 + random() * 0.3);
    const h = w * 0.42;
    const cy = y - height * (0.5 + 0.46 * k);
    const cx = x + lean * (0.5 + 0.46 * k) + (i % 2 ? 1 : -1) * w * (0.32 - 0.3 * k);
    svg += `<path d="M${cx - w} ${cy}C${cx - w * 1.05} ${cy - h * 0.7} ${cx - w * 0.7} ${cy - h} ${cx - w * 0.45} ${cy - h * 0.8}C${cx - w * 0.3} ${cy - h * 1.5} ${cx + w * 0.2} ${cy - h * 1.5} ${cx + w * 0.35} ${cy - h * 0.85}C${cx + w * 0.75} ${cy - h * 1.05} ${cx + w * 1.08} ${cy - h * 0.6} ${cx + w} ${cy}C${cx + w * 0.4} ${cy + h * 0.28} ${cx - w * 0.4} ${cy + h * 0.28} ${cx - w} ${cy}Z" fill="${fill}"/>`;
  }
  return svg;
}

const range = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');

const waterTank = ([x, w]) => `<path d="M${x} 316q${w / 2} -14 ${w} 0v34h-${w}z" fill="#3c6675"/>
  <path d="M${x} 316q${w / 2} -14 ${w} 0v34h-${w * 0.45}v-39z" fill="#2d5362"/>
  <path d="M${x + 5} 350v12M${x + w - 5} 350v12" stroke="#2d5362" stroke-width="3"/>`;

/** The one window still on: someone at a desk in front of a screen. */
const litWindow = (x, y) => `<rect x="${x}" y="${y}" width="80" height="60" fill="url(#night-lamp)"/>
  <rect class="scene-screen" x="${x + 45}" y="${y + 21}" width="27" height="18" fill="#eafcff"/>
  <g fill="#1a3541">
    <path d="M${x + 43} ${y + 19}h31v22h-31zm3 3v16h25v-16z" fill-rule="evenodd"/>
    <path d="M${x + 57} ${y + 41}h3v7h-3zM${x + 37} ${y + 48}h43v4h-43z"/>
    <path d="M${x + 7} ${y + 60}C${x + 7} ${y + 42} ${x + 13} ${y + 37} ${x + 22} ${y + 37}S${x + 31} ${y + 42} ${x + 43} ${y + 45}L${x + 42} ${y + 49}L${x + 34} ${y + 49}V${y + 60}Z"/>
    <circle cx="${x + 23}" cy="${y + 27}" r="8.5"/>
  </g>`;

const airConditioner = (x, y) => `<rect x="${x + 46}" y="${y + 38}" width="32" height="22" fill="#3a6170"/>
  <path d="M${x + 50} ${y + 44}h24M${x + 50} ${y + 49}h24M${x + 50} ${y + 54}h24" stroke="#284b59" stroke-width="2"/>`;

const darkWindow = (x, y) => `<rect x="${x}" y="${y}" width="80" height="60" fill="#0f2b38"/>
  <rect x="${x}" y="${y}" width="80" height="9" fill="#0a212c"/>
  <rect x="${x + 38}" y="${y}" width="4" height="60" fill="#1e4150"/>`;

const buildingWindow = (index) => {
  const x = 790 + (index % 5) * 103;
  const y = 404 + Math.floor(index / 5) * 98;
  const lit = index === 7;
  return `${lit ? litWindow(x, y) : darkWindow(x, y)}${!lit && index % 4 === 1 ? airConditioner(x, y) : ''}
    <rect x="${x - 5}" y="${y + 60}" width="90" height="6" fill="${lit ? '#e2b56f' : '#315a69'}"/>`;
};

// data-depth: how far a layer lags behind while the page scrolls. Far layers lag more.
const NIGHT = `<defs>
  ${gradient('night-sky', [[0, '#0d2536'], [0.38, '#1f4c5e'], [0.62, '#5b8486'], [0.78, '#d9a585']])}
  ${gradient('night-lamp', [[0, '#ffe9b8'], [1, '#ffc468']])}
  ${gradient('night-far', [[0, '#4c7880'], [1, '#3d6872']])}
  ${gradient('night-near', [[0, '#2a5663'], [1, '#102936']])}
  ${gradient('night-wall', [[0, '#24495a'], [1, '#17323f']])}
  ${gradient('night-mist', [[0, '#e3bfa5', 0], [0.55, '#e3bfa5', 0.38], [1, '#e3bfa5', 0]])}
  ${glow('night-glow', '#ffcf80', 0.68)}
  ${glow('night-horizon', '#ffc79a', 0.75)}
  <clipPath id="night-face"><path d="M760 372H1310V800H760Z"/></clipPath>
</defs>
<rect width="1440" height="860" fill="url(#night-sky)"/>
<ellipse cx="470" cy="660" rx="640" ry="210" fill="url(#night-horizon)"/>
${range(15, () => `<circle cx="${620 + random() * 800}" cy="${20 + random() * 230}" r="${1.1 + random() * 0.9}" fill="#eaf3f2" opacity="${0.35 + random() * 0.35}"/>`)}
<g data-depth=".22">
  <path d="M0 652Q260 575 520 632T1000 600T1440 640V900H0Z" fill="#6d9092"/>
  <rect y="560" width="1440" height="130" fill="url(#night-mist)"/>
</g>
<g data-depth=".14">
  <path d="M0 712Q300 640 640 694T1440 670V900H0Z" fill="#446f78"/>
  ${range(13, (i) => pine(30 + i * 66 + random() * 30, 722 + random() * 10, 120 + random() * 70, '#3d6872', 'url(#night-far)'))}
  <rect y="630" width="1440" height="120" fill="url(#night-mist)" opacity=".7"/>
</g>
<g data-depth=".07">
  ${[[830, 48], [886, 48], [1190, 40]].map(waterTank).join('')}
  <path d="M1310 366L1440 398V800H1310Z" fill="#122b37"/>
  <path d="M760 366H1310V800H760Z" fill="url(#night-wall)"/>
  <g clip-path="url(#night-face)"><ellipse cx="1036" cy="535" rx="250" ry="200" fill="url(#night-glow)"/></g>
  <path d="M746 354H1316L1440 384V402L1312 372H746Z" fill="#345f6e"/>
  ${range(20, buildingWindow)}
</g>
<path d="M0 782Q400 732 800 777T1440 762V900H0Z" fill="#15313d"/>
${[[58, 822, 350], [182, 830, 455], [318, 822, 300], [1392, 830, 540]].map(([x, y, h]) => pine(x, y, h, '#102936', 'url(#night-near)')).join('')}
<path d="M0 815Q360 790 760 818T1440 806V900H0Z" fill="${GROUND}"/>`;

const DAWN = `<path d="M0 190Q400 120 800 170T1440 140V240H0Z" fill="#5a7f82"/>
${range(9, (i) => pine(800 + i * 72 + random() * 30, 226, 110 + random() * 95, '#17333f', '#17333f'))}
<path d="M0 222Q500 196 900 216T1440 206V240H0Z" fill="${GROUND}"/>`;

const NARROW = '(max-width: 700px)';

/** The lab at night with one window still on. Decorative. */
export function NightScene() {
  const scene = useRef(null);
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches);

  useEffect(() => {
    const query = window.matchMedia(NARROW);
    const update = () => setNarrow(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const layers = [...scene.current.querySelectorAll('[data-depth]')];
    let frame = 0;
    const move = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, 1000);
        layers.forEach((layer) => layer.setAttribute('transform', `translate(0 ${offset * layer.dataset.depth})`));
      });
    };
    window.addEventListener('scroll', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', move);
    };
  }, []);

  // The narrower view box keeps the lit window in the middle of a phone screen.
  return (
    <svg
      ref={scene}
      className="night-scene"
      viewBox={narrow ? '0 0 1300 860' : '0 0 1440 860'}
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: NIGHT }}
    />
  );
}

/** The same pines at daybreak, for the bottom of the page. Decorative. */
export function DawnScene() {
  return (
    <svg
      className="dawn-scene"
      viewBox="0 0 1440 240"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: DAWN }}
    />
  );
}
