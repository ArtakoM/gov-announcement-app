export const CATEGORIES = ['Health', 'Transport', 'Education', 'Infrastructure'] as const;

export const URGENT_INTERVAL = 7;

export const POSTS_PATH = '/posts';

export function postPath(id: number): string {
  return `/posts/${id}`;
}

export const ANNOUNCEMENTS_QUERY_KEY = 'announcements';

export function announcementQueryKey(id: number | undefined): string {
  return `announcement/${id ?? 'none'}`;
}
