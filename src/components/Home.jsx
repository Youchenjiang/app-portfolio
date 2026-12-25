import React from 'react';
import { FEATURED, MORE, SECURITY } from '../data/projects';
import { POSTS } from '../data/posts';
import { DawnScene, NightScene } from './NightScene';
import { Letters, tilt, useReveal } from './motion';

const MOTTO = '再修一個 bug 就睡';

const Heading = ({ children }) => <h2 className="reveal" aria-label={children}><Letters text={children} /></h2>;

export default function Home() {
  useReveal();
  return (
    <>
      <div className="hero-track">
        <div className="hero">
          <NightScene />
          <h1 className="page" aria-label={MOTTO}><Letters text={MOTTO} /></h1>
        </div>
      </div>

      <section id="security" className="page">
        <Heading>資安</Heading>
        <div className="grid">
          {SECURITY.map(({ title, summary, url }) => (
            <a key={url} href={url} className="project security-item reveal">
              <h3>{title}</h3>
              <p>{summary}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="work" className="page">
        <h2 className="visually-hidden">軟體</h2>
        <div className="grid">
          {FEATURED.map(({ title, summary, url, code, image }) => (
            <div key={url} className="tile reveal">
              <a href={url} className="project">
                <span className="window" {...tilt}><img src={image} alt="" /></span>
                <h3>{title}</h3>
                <p>{summary}</p>
              </a>
              {code && <a href={code} className="tile-code" aria-label={`${title} 的程式碼`}>程式碼</a>}
            </div>
          ))}
        </div>
      </section>

      <div className="dawn page">
        <div className="grid">
          <section id="posts">
            <Heading>文章</Heading>
            {POSTS.map(({ id, title }) => (
              <a key={id} href={`#/posts/${id}`} className="project reveal"><h3>{title}</h3></a>
            ))}
          </section>
          <section>
            <Heading>其他作品</Heading>
            {MORE.map(({ title, summary, url }) => (
              <a key={url} href={url} className="project reveal"><h3>{title}</h3><p>{summary}</p></a>
            ))}
          </section>
        </div>
        <DawnScene />
      </div>
    </>
  );
}
