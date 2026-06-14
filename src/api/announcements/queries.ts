import { NotFoundError, RequestError, requestJson } from '@/utils/apiHelpers';
import { POSTS_PATH, postPath } from './consts';
import { isRawPost, mapPostToAnnouncement } from './mapper';
import type { Announcement } from './types';

export async function getAnnouncements(): Promise<Announcement[]> {
  const data = await requestJson<unknown>(POSTS_PATH);
  if (!Array.isArray(data)) {
    throw new Error('Malformed response: expected a list of announcements');
  }
  return data.filter(isRawPost).map(mapPostToAnnouncement);
}

export async function getAnnouncementById(id: number): Promise<Announcement> {
  let data: unknown;
  try {
    data = await requestJson<unknown>(postPath(id));
  } catch (error) {
    if (error instanceof RequestError && error.status === 404) {
      throw new NotFoundError();
    }
    throw error;
  }

  if (!isRawPost(data)) {
    throw new NotFoundError('Malformed response: not a valid announcement');
  }
  return mapPostToAnnouncement(data);
}
