import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { marked } from 'marked';

export default function ArticleReader({ post }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="article page">
      <a href="#posts" className="article-back"><ArrowLeft size={18} aria-hidden="true" />所有文章</a>
      <h1>{post.title}</h1>
      <div className="article-meta">
        <span>{post.date.replaceAll('-', '/')}，{post.readTime}</span>
        <button type="button" onClick={copyLink}>{copied ? '已複製連結' : '複製連結'}</button>
      </div>
      <div className="article-body" dangerouslySetInnerHTML={{ __html: marked.parse(post.content) }} />
    </article>
  );
}
