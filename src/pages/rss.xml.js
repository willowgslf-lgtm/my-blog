import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../site.config';
import { url } from '../utils/url';

export async function GET(context) {
  const posts = (await getCollection('posts'))
    .filter((post) => !post.data.draft && !post.data.hidden)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: [post.data.category, ...post.data.tags],
      link: url(`posts/${post.id}/`),
    })),
    customData: '<language>zh-cn</language>',
  });
}
