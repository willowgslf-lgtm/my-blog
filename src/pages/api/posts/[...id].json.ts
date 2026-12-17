import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { readingTime, url } from '../../../utils/url';

export async function getStaticPaths() {
  const posts = await getCollection('posts');

  return posts
    .filter((post) => !post.data.draft && !post.data.hidden)
    .map((post) => ({
      params: { id: post.id },
      props: { post },
    }));
}

export const GET: APIRoute = ({ props }) => {
  const { post } = props as {
    post: Awaited<ReturnType<typeof getCollection<'posts'>>>[number];
  };

  return Response.json({
    version: 1,
    id: post.id,
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate.toISOString(),
    updatedDate: post.data.updatedDate?.toISOString() ?? null,
    category: post.data.category,
    tags: post.data.tags,
    readingMinutes: readingTime(post.body),
    url: url(`posts/${post.id}/`),
    markdown: post.body ?? '',
  });
};
