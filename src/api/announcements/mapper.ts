import { capitalizeWords } from '@/utils/capitalizeWords';
import { CATEGORIES, URGENT_INTERVAL } from './consts';
import type { Announcement, Category, RawPost } from './types';

export function isRawPost(value: unknown): value is RawPost {
  if (typeof value !== 'object' || value === null) return false;
  const post = value as Record<string, unknown>;
  return (
    typeof post.id === 'number' &&
    Number.isInteger(post.id) &&
    typeof post.title === 'string' &&
    typeof post.body === 'string'
  );
}

function deriveCategory(id: number): Category {
  const index = ((id % CATEGORIES.length) + CATEGORIES.length) % CATEGORIES.length;
  return CATEGORIES[index];
}

export function mapPostToAnnouncement(post: RawPost): Announcement {
  return {
    id: post.id,
    title: capitalizeWords(post.title),
    body: post.body,
    category: deriveCategory(post.id),
    isUrgent: post.id % URGENT_INTERVAL === 0,
  };
}
