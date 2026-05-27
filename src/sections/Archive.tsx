'use client';
import { useState, useEffect } from 'react';

type Post = {
  title: string;
  link: string;
  cleanDescription: string;
  category: string;
  image: string | null;
  date: string;
};

function decodeHTML(str: string) {
  return str
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

export default function Archive({ limit }: { limit?: number }) {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('/api/posts')
      .then(r => r.json())
      .then(setPosts)
      .catch(console.error);
  }, []);

  const displayPosts = limit ? posts.slice(0, limit) : posts;

  return (
    <section id="read" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="mx-auto" style={{ maxWidth: 1440, padding: 'clamp(60px, 8vw, 100px) 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid var(--burgundy)', paddingBottom: 16, marginBottom: 0 }}>
          <h2 className="animate-on-scroll" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(48px, 7vw, 80px)', color: 'var(--burgundy)', lineHeight: 1.0, letterSpacing: '-1px', margin: 0 }}>
            The Archive
          </h2>
          <a href="https://figureitoutwithfia.substack.com" target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 13, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--burgundy)', textDecoration: 'none' }}>See All →</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 0 }}>
          {displayPosts.map((post, index) => (
            <a key={index} href={post.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', borderBottom: '1px solid var(--burgundy)', padding: '32px 24px 32px 0' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 11, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--burgundy)', margin: '0 0 12px', opacity: 0.6 }}>{post.date}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(20px, 2vw, 26px)', color: 'var(--burgundy)', margin: '0 0 12px', lineHeight: 1.2 }}>{decodeHTML(post.title)}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 15, color: 'var(--burgundy)', lineHeight: 1.6, margin: 0, opacity: 0.7 }}>{decodeHTML(post.cleanDescription)}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}