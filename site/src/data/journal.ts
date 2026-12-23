import { getCollection } from 'astro:content';

export async function getPublishedJournal() {
  const now = Date.now();
  const posts = await getCollection('journal', ({ data }) => !data.draft && data.publishedDate.getTime() <= now);
  return posts.sort((a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime());
}
