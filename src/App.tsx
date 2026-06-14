import { Navigate, Route, Routes } from 'react-router';
import { PageLayout } from '@/components/layout/page-layout';
import { FeedPage } from '@/pages/feed-page';
import { DetailPage } from '@/pages/detail-page';
import { BookmarksPage } from '@/pages/bookmarks-page';
import { NotFoundPage } from '@/pages/not-found-page';

export default function App() {
  return (
    <PageLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/announcements" replace />} />
        <Route path="/announcements" element={<FeedPage />} />
        <Route path="/announcements/:id" element={<DetailPage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageLayout>
  );
}
