import React from 'react';
import { FEATURED, MORE, SECURITY } from '../data/projects';
import { POSTS } from '../data/posts';
import { DawnScene, NightScene } from './NightScene';

export default function Home() {
  return (
    <>
      <div className="hero">
        <NightScene />
        <h1 className="page">再修一個 bug 就睡</h1>
      </div>

      <section id="security" className="page">
        <h2>資安</h2>
        <div className="grid">
          {SECURITY.map(({ title, summary, url }) => (
            <a key={url} href={url} className="project security-item">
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
            <div key={url} className="tile">
              <a href={url} className="project">
                <span className="window"><img src={image} alt="" /></span>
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
            <h2>文章</h2>
            {POSTS.map(({ id, title }) => (
              <a key={id} href={`#/posts/${id}`} className="project"><h3>{title}</h3></a>
            ))}
          </section>
          <section>
            <h2>其他作品</h2>
            {MORE.map(({ title, summary, url }) => (
              <a key={url} href={url} className="project"><h3>{title}</h3><p>{summary}</p></a>
            ))}
          </section>
        </div>
        <DawnScene />
      </div>
    </>
  );
}
