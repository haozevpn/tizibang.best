import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CATEGORIES } from '../data/site';
import { getActiveTagSet } from '../utils/seo';

export const GET: APIRoute = async () => {
  const priorityRank: Record<string, number> = { P0: 0, P1: 1, P2: 2 };
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort((a, b) => {
    const pa = priorityRank[a.data.priority ?? 'P1'] ?? 1;
    const pb = priorityRank[b.data.priority ?? 'P1'] ?? 1;
    if (pa !== pb) return pa - pb;
    return (b.data.updatedDate ?? b.data.pubDate).getTime() - (a.data.updatedDate ?? a.data.pubDate).getTime();
  });

  const activeTags = getActiveTagSet(posts);

  const payload = posts.map((post) => {
    const cat = CATEGORIES[post.data.category];
    return {
      id: post.id,
      title: post.data.title,
      description: post.data.description,
      category: post.data.category,
      categoryName: cat?.name ?? post.data.category,
      badgeTone: cat?.badgeTone ?? 'green',
      badgeLabel: post.data.badgeLabel ?? cat?.name ?? post.data.category,
      tags: post.data.tags.slice(0, 4).map((t) => ({ name: t, linked: activeTags.has(t) })),
      date: (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10),
      readingTime: post.data.readingTime ?? '',
      wordCount: post.data.wordCount ?? '',
      search: `${post.data.title} ${post.data.description} ${post.data.tags.join(' ')}`.toLowerCase(),
    };
  });

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
