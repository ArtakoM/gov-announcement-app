import { describe, expect, it } from 'vitest';
import { isRawPost, mapPostToAnnouncement } from './mapper';
import type { RawPost } from './types';

describe('mapPostToAnnouncement', () => {
  const base: RawPost = { id: 1, title: 'hello world', body: 'a body' };

  it('maps id and body verbatim and title-cases the title', () => {
    const result = mapPostToAnnouncement(base);
    expect(result.id).toBe(1);
    expect(result.body).toBe('a body');
    expect(result.title).toBe('Hello World');
  });

  it('derives category from id % 4', () => {
    expect(mapPostToAnnouncement({ ...base, id: 4 }).category).toBe('Health');
    expect(mapPostToAnnouncement({ ...base, id: 1 }).category).toBe('Transport');
    expect(mapPostToAnnouncement({ ...base, id: 2 }).category).toBe('Education');
    expect(mapPostToAnnouncement({ ...base, id: 3 }).category).toBe('Infrastructure');
  });

  it('flags isUrgent when id is divisible by 7', () => {
    expect(mapPostToAnnouncement({ ...base, id: 7 }).isUrgent).toBe(true);
    expect(mapPostToAnnouncement({ ...base, id: 14 }).isUrgent).toBe(true);
    expect(mapPostToAnnouncement({ ...base, id: 8 }).isUrgent).toBe(false);
  });
});

describe('isRawPost', () => {
  it('accepts well-formed posts', () => {
    expect(isRawPost({ id: 1, title: 't', body: 'b' })).toBe(true);
  });

  it('rejects malformed values', () => {
    expect(isRawPost(null)).toBe(false);
    expect(isRawPost({})).toBe(false);
    expect(isRawPost({ id: '1', title: 't', body: 'b' })).toBe(false);
    expect(isRawPost({ id: 1.5, title: 't', body: 'b' })).toBe(false);
    expect(isRawPost({ id: 1, title: 't' })).toBe(false);
  });
});
