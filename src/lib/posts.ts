import { getCollection, type CollectionEntry } from 'astro:content';
import { topicsForTags, type PostTone, type Topic } from './topics';

export type BlogPost = CollectionEntry<'blog'>;

export interface PostSummary {
  post: BlogPost;
  slug: string;
  href: string;
  title: string;
  description: string;
  date: Date;
  tags: readonly string[];
  topics: Topic[];
  tone: PostTone;
  minutes: number;
}

const WORDS_PER_MINUTE = 220;

function readingMinutes(body: string): number {
  const prose = body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ');
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function isPublished(post: BlogPost): boolean {
  return !post.data.draft;
}

export function toSummary(post: BlogPost): PostSummary {
  const tags = post.data.tags ?? [];
  const topics = topicsForTags(tags);
  const { description } = post.data;
  if (!description) {
    throw new Error(`Published post "${post.slug}" needs a description`);
  }
  return {
    post,
    slug: post.slug,
    href: `/blog/${post.slug}`,
    title: post.data.title,
    description,
    date: post.data.date,
    tags,
    topics,
    tone: topics[0] ? topics[0].tone : 'plain',
    minutes: readingMinutes(post.body),
  };
}

export async function getPublishedPosts(): Promise<PostSummary[]> {
  const posts = await getCollection('blog', isPublished);
  return posts
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map(toSummary);
}

export function transitionName(slug: string): string {
  return `post-${slug}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatMonth(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

export function monthAbbrev(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short' });
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
