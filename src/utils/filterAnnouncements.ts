import type { Announcement, CategoryFilter } from '@/api/announcements/types';

export function filterAnnouncements(
  items: Announcement[],
  query: string,
  category: CategoryFilter,
): Announcement[] {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesQuery =
      normalizedQuery === '' || item.title.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}
