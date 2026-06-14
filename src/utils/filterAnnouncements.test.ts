import { describe, expect, it } from 'vitest';
import { filterAnnouncements } from './filterAnnouncements';
import type { Announcement } from '@/api/announcements/types';

const items: Announcement[] = [
  { id: 1, title: 'Road Closure Notice', body: '', category: 'Transport', isUrgent: false },
  { id: 2, title: 'School Term Dates', body: '', category: 'Education', isUrgent: false },
  { id: 3, title: 'Hospital Opening', body: '', category: 'Health', isUrgent: true },
  { id: 4, title: 'Bridge Repair', body: '', category: 'Infrastructure', isUrgent: false },
];

describe('filterAnnouncements', () => {
  it('returns everything when query is empty and category is All', () => {
    expect(filterAnnouncements(items, '', 'All')).toHaveLength(4);
  });

  it('matches title case-insensitively and ignores surrounding whitespace', () => {
    const result = filterAnnouncements(items, '  road  ', 'All');
    expect(result.map((item) => item.id)).toEqual([1]);
  });

  it('filters by category', () => {
    const result = filterAnnouncements(items, '', 'Health');
    expect(result.map((item) => item.id)).toEqual([3]);
  });

  it('applies search and category together', () => {
    expect(filterAnnouncements(items, 'school', 'Health')).toEqual([]);
    expect(filterAnnouncements(items, 'opening', 'Health').map((item) => item.id)).toEqual([3]);
  });

  it('returns an empty array when nothing matches', () => {
    expect(filterAnnouncements(items, 'nonexistent', 'All')).toEqual([]);
  });
});
