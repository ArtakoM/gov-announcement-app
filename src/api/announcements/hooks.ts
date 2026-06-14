import { getQueryData, useQuery, type UseQueryResult } from '@/hooks/useQuery';
import { ANNOUNCEMENTS_QUERY_KEY, announcementQueryKey } from './consts';
import { getAnnouncementById, getAnnouncements } from './queries';
import type { Announcement } from './types';

export function useAnnouncements(): UseQueryResult<Announcement[]> {
  return useQuery<Announcement[]>(ANNOUNCEMENTS_QUERY_KEY, getAnnouncements);
}

export function useAnnouncement(id: number | undefined): UseQueryResult<Announcement> {
  const list = getQueryData<Announcement[]>(ANNOUNCEMENTS_QUERY_KEY);
  const fromList = id === undefined ? undefined : list?.find((item) => item.id === id);

  return useQuery<Announcement>(
    announcementQueryKey(id),
    () =>
      id === undefined ? Promise.reject(new Error('Missing announcement id')) : getAnnouncementById(id),
    { enabled: id !== undefined && fromList === undefined, initialData: fromList },
  );
}
