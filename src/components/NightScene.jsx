import React, { useLayoutEffect, useRef } from 'react';
import { prefersStill } from './motion';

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

// Lines of code on the screen: indent, width, colour. Readable as code only once the camera is close.
const CODE = [[0, 7, '#ffd38a'], [1.6, 11, '#8fb9c4'], [1.6, 6, '#8fb9c4'], [3.2, 9, '#e89a7c'], [3.2, 12, '#8fb9c4'], [1.6, 4, '#ffd38a'], [0, 2, '#ffd38a'], [0, 9, '#5f8b98']];

/** The one window still on: someone at a desk in front of a screen. */
const litWindow = (x, y) => `<rect x="${x}" y="${y}" width="80" height="60" fill="url(#night-lamp)"/>
  <g>
    <rect x="${x + 45}" y="${y + 21}" width="27" height="18" fill="${GROUND}"/>
    <g data-code>${CODE.map(([indent, width, color], i) => `<rect x="${x + 48 + indent}" y="${y + 23.4 + i * 1.5}" width="${width}" height=".55" rx=".25" fill="${color}"/>`).join('')}</g>
    <g data-glare><rect class="scene-screen" x="${x + 45}" y="${y + 21}" width="27" height="18" fill="#eafcff"/></g>
  </g>
  <g fill="#1a3541">
    <path d="M${x + 43} ${y + 19}h31v22h-31zm3 3v16h25v-16z" fill-rule="evenodd"/>
    <path d="M${x + 57} ${y + 41}h3v7h-3zM${x + 37} ${y + 48}h43v4h-43z"/>
    <path d="M${x + 7} ${y + 60}C${x + 7} ${y + 42} ${x + 13} ${y + 37} ${x + 22} ${y + 37}S${x + 31} ${y + 42} ${x + 43} ${y + 45}L${x + 42} ${y + 49}L${x + 34} ${y + 49}V${y + 60}Z"/>
    <circle class="scene-head" cx="${x + 23}" cy="${y + 27}" r="8.5"/>
  </g>`;

const airConditioner = (x, y) => `<rect x="${x + 46}" y="${y + 38}" width="32" height="22" fill="#3a6170"/>
  <path d="M${x + 50} ${y + 44}h24M${x + 50} ${y + 49}h24M${x + 50} ${y + 54}h24" stroke="#284b59" stroke-width="2"/>`;

const darkWindow = (x, y) => `<rect x="${x}" y="${y}" width="80" height="60" fill="#0f2b38"/>
  <rect x="${x}" y="${y}" width="80" height="9" fill="#0a212c"/>
  <rect x="${x + 38}" y="${y}" width="4" height="60" fill="#1e4150"/>`;

// The other lights go out in this order while the page opens.
const litWindowOverlay = (x, y, index) => {
  const curtain = index % 2 ? 24 : 14;
  const curtains = `<path d="M${x} ${y}h${curtain}v60h-${curtain}zM${x + 80} ${y}h-14v60h14z" fill="#d9964f" opacity=".55"/>`;
  return `<g class="scene-light" style="--off:${(index * 7) % 20}">
    <rect x="${x}" y="${y}" width="80" height="60" fill="url(#night-lamp)"/>
    ${index % 3 ? curtains : ''}
    <path d="M${x + 38} ${y}h4v60h-4z" fill="#8a6238"/>
  </g>`;
};

const buildingWindow = (index) => {
  const x = 790 + (index % 5) * 103;
  const y = 404 + Math.floor(index / 5) * 98;
  const lit = index === 7;
  return `<g class="scene-window">${lit ? litWindow(x, y) : darkWindow(x, y) + litWindowOverlay(x, y, index)}${!lit && index % 4 === 1 ? airConditioner(x, y) : ''}
    <rect x="${x - 5}" y="${y + 60}" width="90" height="6" fill="${lit ? '#e2b56f' : '#315a69'}"/></g>`;
};

const mistBank = (y, delay) => `<g class="scene-mist" style="animation-delay:-${delay}s">
  <ellipse cx="240" cy="${y}" rx="420" ry="34" fill="url(#night-haze)"/>
  <ellipse cx="1010" cy="${y + 16}" rx="520" ry="40" fill="url(#night-haze)"/></g>`;

// data-shift: how far a layer moves with the pointer. The building stays still, because the camera aims at it.
const NIGHT = `<defs>
  ${gradient('night-sky', [[0, '#0d2536'], [0.38, '#1f4c5e'], [0.62, '#5b8486'], [0.78, '#d9a585']])}
  ${gradient('night-lamp', [[0, '#ffe9b8'], [1, '#ffc468']])}
  ${gradient('night-far', [[0, '#4c7880'], [1, '#3d6872']])}
  ${gradient('night-near', [[0, '#2a5663'], [1, '#102936']])}
  ${gradient('night-wall', [[0, '#24495a'], [1, '#17323f']])}
  ${gradient('night-mist', [[0, '#e3bfa5', 0], [0.55, '#e3bfa5', 0.38], [1, '#e3bfa5', 0]])}
  ${glow('night-glow', '#ffcf80', 0.68)}
  ${glow('night-horizon', '#ffc79a', 0.75)}
  ${glow('night-haze', '#f0d3bd', 0.5)}
  <linearGradient id="night-trail"><stop stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
  <clipPath id="night-face"><path d="M760 372H1310V800H760Z"/></clipPath>
</defs>
<rect width="1440" height="860" fill="url(#night-sky)"/>
<ellipse cx="470" cy="660" rx="640" ry="210" fill="url(#night-horizon)"/>
<g data-shift="14">${range(46, () => `<circle class="scene-star" style="--i:${(random() * 6).toFixed(2)}" cx="${random() * 1440}" cy="${15 + random() * 300}" r="${0.9 + random() * 1.1}" fill="#eaf3f2" opacity="${0.35 + random() * 0.45}"/>`)}
  <rect class="scene-meteor" width="150" height="1.8" rx=".9" fill="url(#night-trail)"/></g>
<g data-shift="11">
  <path d="M0 652Q260 575 520 632T1000 600T1440 640V900H0Z" fill="#6d9092"/>
  <rect y="560" width="1440" height="130" fill="url(#night-mist)"/>
</g>
<g data-shift="6">
  <path d="M0 712Q300 640 640 694T1440 670V900H0Z" fill="#446f78"/>
  ${range(13, (i) => pine(30 + i * 66 + random() * 30, 722 + random() * 10, 120 + random() * 70, '#3d6872', 'url(#night-far)'))}
  <rect y="630" width="1440" height="120" fill="url(#night-mist)" opacity=".7"/>
  ${mistBank(690, 9)}
</g>
<g>
  ${[[830, 48], [886, 48], [1190, 40]].map(waterTank).join('')}
  <path d="M1310 366L1440 398V800H1310Z" fill="#122b37"/>
  <path d="M760 366H1310V800H760Z" fill="url(#night-wall)"/>
  <g clip-path="url(#night-face)"><ellipse class="scene-glow" cx="1036" cy="535" rx="250" ry="200" fill="url(#night-glow)"/></g>
  <path d="M746 354H1316L1440 384V402L1312 372H746Z" fill="#345f6e"/>
  ${range(20, buildingWindow)}
</g>
<g data-shift="-9">${mistBank(770, 0)}<path d="M-40 782Q400 732 800 777T1480 762V900H-40Z" fill="#15313d"/></g>
<g data-shift="-30" data-near>${[[58, 822, 350], [182, 830, 455], [318, 822, 300], [1392, 830, 540]].map(([x, y, h]) => pine(x, y, h, '#102936', 'url(#night-near)')).join('')}
<path d="M-60 815Q360 790 760 818T1500 806V900H-60Z" fill="${GROUND}"/></g>`;

const DAWN = `<defs>${glow('dawn-glow', '#fff0cf', 0.8)}</defs>
<g class="dawn-sun"><circle cx="430" cy="120" r="118" fill="url(#dawn-glow)"/><circle cx="430" cy="120" r="34" fill="#fff3d8"/></g>
<path d="M0 190Q400 120 800 170T1440 140V240H0Z" fill="#5a7f82"/>
${range(9, (i) => pine(800 + i * 72 + random() * 30, 226, 110 + random() * 95, '#17333f', '#17333f'))}
<path d="M0 222Q500 196 900 216T1440 206V240H0Z" fill="${GROUND}"/>`;

const HEIGHT = 860;
const SCREEN = { x: 1054.5, y: 532, width: 27, height: 18 }; // the monitor in the lit window
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from, to, amount) => from + (to - from) * amount;

/** Part of the drawing the camera sees. zoom 0: the whole scene. zoom 1: only the monitor. */
function camera(width, height, zoom) {
  // A narrower scene keeps the lit window in the middle of a phone screen.
  const sceneWidth = width <= 700 ? 1300 : 1440;
  const scale = Math.max(width / sceneWidth, height / HEIGHT);
  const full = width / scale;
  const close = Math.min(SCREEN.width, SCREEN.height * (width / height)) * 0.75;
  const viewWidth = full * (close / full) ** zoom;
  const viewHeight = viewWidth * (height / width);
  const fromLeft = (SCREEN.x - sceneWidth + full) / full;
  const fromTop = (SCREEN.y - HEIGHT + height / scale) / (height / scale);
  return [
    SCREEN.x - viewWidth * mix(fromLeft, 0.5, zoom),
    SCREEN.y - viewHeight * mix(fromTop, 0.5, zoom),
    viewWidth,
    viewHeight,
  ];
}

function fireflySprite() {
  const sprite = document.createElement('canvas');
  sprite.width = 64;
  sprite.height = 64;
  const context = sprite.getContext('2d');
  const light = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, 'rgba(255, 250, 215, 1)');
  light.addColorStop(0.1, 'rgba(255, 226, 140, .9)');
  light.addColorStop(0.35, 'rgba(255, 200, 100, .22)');
  light.addColorStop(1, 'rgba(255, 190, 90, 0)');
  context.fillStyle = light;
  context.fillRect(0, 0, 64, 64);
  return sprite;
}

/** Fireflies wander over the hill and gather around the pointer. */
function createFireflies(canvas) {
  const context = canvas.getContext('2d');
  const sprite = fireflySprite();
  const flies = Array.from({ length: window.innerWidth <= 700 ? 22 : 48 }, () => ({
    x: Math.random(), y: 0.55 + Math.random() * 0.42, vx: 0, vy: 0, phase: Math.random() * 7, size: 10 + Math.random() * 22,
  }));
  return (time, step, width, height, pointer, opacity) => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.style.display = opacity > 0 ? '' : 'none';
    if (opacity <= 0) return;
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = 'lighter';
    flies.forEach((fly) => {
      const angle = Math.sin(time * 0.31 + fly.phase * 3) * 3 + Math.cos(time * 0.17 + fly.phase) * 3;
      fly.vx += Math.cos(angle) * 0.00004 * step;
      fly.vy += (Math.sin(angle) * 0.00004 + (0.76 - fly.y) * 0.00004) * step;
      const dx = pointer.x - fly.x;
      const dy = pointer.y - fly.y;
      const distance = Math.hypot(dx * (width / height), dy);
      if (pointer.active && distance < 0.38 && distance > 0.05) {
        fly.vx += dx * 0.0011 * step;
        fly.vy += dy * 0.0011 * step;
      }
      fly.vx *= 0.965 ** step;
      fly.vy *= 0.965 ** step;
      fly.x = (fly.x + fly.vx * step + 1.04) % 1.04;
      fly.y = clamp(fly.y + fly.vy * step, 0.05, 1);
      context.globalAlpha = opacity * (0.25 + 0.75 * Math.max(0, Math.sin(time * 1.3 + fly.phase * 5)));
      context.drawImage(sprite, fly.x * width - fly.size, fly.y * height - fly.size, fly.size * 2, fly.size * 2);
    });
  };
}

/**
 * The lab at night with one window still on. Decorative.
 * Scrolling moves the camera through that window into the monitor, whose dark screen becomes the page.
 */
export function NightScene() {
  const scene = useRef(null);
  const sky = useRef(null);

  useLayoutEffect(() => {
    const svg = scene.current;
    const hero = svg.parentElement;
    const track = hero.parentElement;
    const title = hero.querySelector('h1');
    const glare = svg.querySelector('[data-glare]');
    const code = svg.querySelector('[data-code]');
    const layers = [...svg.querySelectorAll('[data-shift]')];
    const still = prefersStill();
    const drawFireflies = createFireflies(sky.current);
    const pointer = { x: 0.5, y: 0.5, active: false };
    const look = { x: 0, y: 0 };
    let zoom = 0;
    let last = 0;
    let frame = 0;
    let drawn = '';

    const drawScene = (width, height) => {
      svg.setAttribute('viewBox', camera(width, height, zoom).join(' '));
      if (still) return;
      // Close to the building the other layers are out of view, so they are not drawn.
      const near = zoom > 0.38;
      if (zoom > 0.02) svg.classList.add('opened');
      layers.forEach((layer) => {
        layer.style.display = near ? 'none' : '';
        if (near) return;
        const shift = Number(layer.dataset.shift) * 2;
        // The nearest trees also grow faster than the rest, so the camera seems to pass between them.
        const grow = 'near' in layer.dataset ? 1 + zoom * 3 : 1;
        layer.setAttribute('transform', `translate(${look.x * shift + SCREEN.x * (1 - grow)} ${look.y * shift * 0.4 + SCREEN.y * (1 - grow)}) scale(${grow})`);
      });
      glare.setAttribute('opacity', clamp((0.8 - zoom) / 0.3));
      code.setAttribute('opacity', clamp((1 - zoom) / 0.12));
      title.style.opacity = clamp(1 - zoom * 4);
      title.style.transform = `translateY(${zoom * -160}px)`;
    };

    const draw = (now) => {
      const step = clamp((now - last) / 16.7, 0.2, 3);
      last = now;
      const width = svg.clientWidth;
      const height = svg.clientHeight;
      const target = still ? 0 : clamp(window.scrollY / (track.offsetHeight - height * 1.2));
      zoom += (target - zoom) * (1 - 0.8 ** step);
      if (Math.abs(target - zoom) < 0.0005) zoom = target;
      look.x += ((pointer.active ? pointer.x - 0.5 : 0) - look.x) * 0.06 * step;
      look.y += ((pointer.active ? pointer.y - 0.5 : 0) - look.y) * 0.06 * step;
      // Writing the same values again would still repaint the whole scene, which flickers on phones.
      const view = [width, height, zoom, look.x.toFixed(3), look.y.toFixed(3)].join();
      if (view !== drawn) drawScene(width, height);
      drawn = view;
      if (still) return;
      // On a phone the fireflies are gone after a short scroll, so nothing at all moves once the camera has stopped.
      drawFireflies(now / 1000, step, width, height, pointer, clamp(1 - zoom * (width <= 700 ? 12 : 3)));
      frame = requestAnimationFrame(draw);
    };

    const move = ({ clientX, clientY, pointerType }) => {
      if (pointerType !== 'mouse') return;
      const box = hero.getBoundingClientRect();
      pointer.x = (clientX - box.left) / box.width;
      pointer.y = (clientY - box.top) / box.height;
      pointer.active = true;
    };
    const leave = () => { pointer.active = false; };
    const redraw = () => still && draw(0);

    // Nothing is drawn while the scene is off screen.
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      cancelAnimationFrame(frame);
      if (isIntersecting && !still) frame = requestAnimationFrame(draw);
    });
    draw(0);
    observer.observe(track);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    window.addEventListener('resize', redraw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
      window.removeEventListener('resize', redraw);
    };
  }, []);

  return (
    <>
      <svg
        ref={scene}
        className="night-scene"
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: NIGHT }}
      />
      <div aria-hidden="true"><canvas ref={sky} className="fireflies" /></div>
    </>
  );
}

/** The same pines at daybreak, for the bottom of the page. Decorative. */
export function DawnScene() {
  return (
    <svg
      className="dawn-scene reveal"
      viewBox="0 0 1440 240"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: DAWN }}
    />
  );
}
