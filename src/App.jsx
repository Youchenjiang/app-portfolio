import React, { useEffect, useState } from 'react';
import Home from './components/Home';
import ArticleReader from './components/ArticleReader';
import { POSTS } from './data/posts';

const POST_PREFIX = '#/posts/';

const useHash = () => {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  return hash;
};

export default function App() {
  const hash = useHash();
  const post = hash.startsWith(POST_PREFIX)
    ? POSTS.find(({ id }) => id === hash.slice(POST_PREFIX.length))
    : undefined;

  // Section links must also work from an article, where the section is not on the page yet.
  useEffect(() => {
    const section = post || !hash ? null : document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
    document.title = post ? `${post.title} | youchen.sec` : 'youchen.sec';
  }, [hash, post]);

  return (
    <>
      <header className="site-header">
        <div className="page">
          <a href="#top" className="site-name">youchen.sec</a>
          <nav aria-label="主選單">
            <a href="#security">資安</a>
            <a href="#work">軟體</a>
            <a href="#posts">文章</a>
            <a href="https://github.com/Youchenjiang">GitHub</a>
          </nav>
        </div>
      </header>
      <main>{post ? <ArticleReader post={post} /> : <Home />}</main>
      <footer className="site-footer">
        <div className="page">
          <span>© {new Date().getFullYear()} Youchen Jiang</span>
          <a href="mailto:g1014308@gmail.com">g1014308@gmail.com</a>
        </div>
      </footer>
    </>
  );
}
