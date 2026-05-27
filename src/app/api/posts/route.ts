import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://figureitoutwithfia.substack.com/feed', {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return NextResponse.json([], { status: 200 });
    }

    const xml = await res.text();
    const items = xml.match(/<item>([\s\S]*?)<\/item>/g) || [];

    const posts = items.map(item => {
      const title = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/)?.[1] ||
                    item.match(/<title>(.*?)<\/title>/)?.[1] || '';
      const link = item.match(/<link>(.*?)<\/link>/)?.[1] || '';
      const description = item.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>/)?.[1] ||
                          item.match(/<description>(.*?)<\/description>/)?.[1] || '';
      const pubDate = item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || '';
      const category = item.match(/<category><!\[CDATA\[(.*?)\]\]><\/category>/)?.[1] || '';
      const imageMatch = description.match(/<img[^>]+src="([^">]+)"/);
      const image = imageMatch?.[1] || null;
      const cleanDescription = description.replace(/<[^>]*>/g, '').slice(0, 140) + '...';
      const date = pubDate ? new Date(pubDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      return { title, link, cleanDescription, category, image, date };
    });

    return NextResponse.json(posts);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}