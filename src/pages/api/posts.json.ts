import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../../site.config';
import { readingTime, url } from '../../utils/url';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts'))
    .filter((post) => !post.data.draft && !post.data.hidden)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  const categoryMap = new Map<string, number>();
  const tagMap = new Map<string, number>();

  const items = posts.map((post) => {
    categoryMap.set(post.data.category, (categoryMap.get(post.data.category) ?? 0) + 1);
    for (const tag of post.data.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }

    return {
      id: post.id,
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate.toISOString(),
      updatedDate: post.data.updatedDate?.toISOString() ?? null,
      category: post.data.category,
      tags: post.data.tags,
      readingMinutes: readingTime(post.body),
      url: url(`posts/${post.id}/`),
    };
  });

  return Response.json({
    version: 1,
    generatedAt: new Date().toISOString(),
    site: {
      title: siteConfig.title,
      description: siteConfig.description,
      author: siteConfig.author,
      basePath: import.meta.env.BASE_URL,
      webUrl: import.meta.env.SITE,
    },
    categories: [...categoryMap.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN')),
    tags: [...tagMap.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN')),
    posts: items,
  });
};
