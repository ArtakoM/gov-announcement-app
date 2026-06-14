import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App';
import { PreferencesProvider } from '@/context/PreferencesContext';
import { clearQueryCache } from '@/hooks/useQuery';

const POSTS = [
  { id: 1, title: 'road closure notice', body: 'A road will be closed.' },
  { id: 2, title: 'school term dates', body: 'Term dates published.' },
  { id: 7, title: 'bridge repair plan', body: 'Bridge works scheduled.' },
  { id: 8, title: 'clinic opening hours', body: 'New clinic hours.' },
];

function jsonResponse(data: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  } as unknown as Response;
}

function successFetch() {
  return vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith('/posts')) return jsonResponse(POSTS);
    const match = url.match(/\/posts\/(\d+)$/);
    if (match) {
      const post = POSTS.find((p) => p.id === Number(match[1]));
      return post ? jsonResponse(post) : jsonResponse({}, 404);
    }
    return jsonResponse({}, 404);
  });
}

function renderApp(initialEntries: string[] = ['/announcements']) {
  return render(
    <PreferencesProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <App />
      </MemoryRouter>
    </PreferencesProvider>,
  );
}

const fetchMock = () => globalThis.fetch as unknown as Mock;

beforeEach(() => {
  clearQueryCache();
  localStorage.clear();
  vi.stubGlobal('fetch', successFetch());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Feed', () => {
  it('fetches on load and renders every announcement with badge + urgent indicator', async () => {
    renderApp();

    const cards = await screen.findAllByRole('article');
    expect(cards).toHaveLength(4);

    expect(screen.getByText('Road Closure Notice')).toBeInTheDocument();

    const urgentCard = screen.getByText('Bridge Repair Plan').closest('article')!;
    expect(within(urgentCard).getByText(/urgent/i)).toBeInTheDocument();
    expect(within(urgentCard).getByText('Infrastructure')).toBeInTheDocument();
  });

  it('filters by title in real time without an extra request', async () => {
    renderApp();
    await screen.findAllByRole('article');
    const requestsAfterLoad = fetchMock().mock.calls.length;

    fireEvent.change(screen.getByLabelText(/search announcements/i), {
      target: { value: 'road' },
    });

    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText('Road Closure Notice')).toBeInTheDocument();
    expect(screen.queryByText('School Term Dates')).not.toBeInTheDocument();
    expect(fetchMock().mock.calls.length).toBe(requestsAfterLoad);
  });

  it('applies the category filter together with search', async () => {
    renderApp();
    await screen.findAllByRole('article');

    fireEvent.click(screen.getByRole('button', { name: 'Health' }));
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText('Clinic Opening Hours')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/search announcements/i), {
      target: { value: 'road' },
    });
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
    expect(screen.getByText(/no announcements found/i)).toBeInTheDocument();
  });
});

describe('Detail', () => {
  it('reuses cached data (no refetch) and preserves the feed search on Back', async () => {
    renderApp(['/announcements?q=road']);

    const card = (await screen.findAllByRole('article'))[0];
    expect(within(card).getByText('Road Closure Notice')).toBeInTheDocument();

    fireEvent.click(within(card).getByRole('link'));

    expect(await screen.findByRole('heading', { name: 'Road Closure Notice' })).toBeInTheDocument();
    expect(screen.getByText('Announcement #1')).toBeInTheDocument();
    expect(screen.getByText('A road will be closed.')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /back to feed/i })).toHaveAttribute(
      'href',
      '/announcements?q=road',
    );

    const urls = fetchMock().mock.calls.map((call) => String(call[0]));
    expect(urls).toEqual([expect.stringMatching(/\/posts$/)]);
  });

  it('falls back to the single-post endpoint on a cold deep link', async () => {
    renderApp(['/announcements/2']);

    expect(await screen.findByRole('heading', { name: 'School Term Dates' })).toBeInTheDocument();
    const urls = fetchMock().mock.calls.map((call) => String(call[0]));
    expect(urls.some((url) => /\/posts\/2$/.test(url))).toBe(true);
  });

  it('shows a not-found state for an id that does not exist', async () => {
    renderApp(['/announcements/9999']);
    expect(await screen.findByText(/announcement not found/i)).toBeInTheDocument();
  });
});

describe('Bookmarks', () => {
  it('toggling a bookmark on the feed updates the nav badge', async () => {
    renderApp();
    await screen.findAllByRole('article');

    const badge = screen.getByLabelText(/bookmarked/i);
    expect(badge).toHaveTextContent('0');

    fireEvent.click(screen.getAllByRole('button', { name: /add bookmark/i })[0]);
    await waitFor(() => expect(badge).toHaveTextContent('1'));

    fireEvent.click(screen.getAllByRole('button', { name: /remove bookmark/i })[0]);
    await waitFor(() => expect(badge).toHaveTextContent('0'));
  });
});

describe('Error handling', () => {
  it('shows an error state and recovers via Retry', async () => {
    let attempt = 0;
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        if (String(input).endsWith('/posts')) {
          attempt += 1;
          if (attempt === 1) throw new Error('Network down');
          return jsonResponse(POSTS);
        }
        return jsonResponse({}, 404);
      }),
    );

    renderApp();

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));

    expect(await screen.findAllByRole('article')).toHaveLength(4);
  });
});

describe('Display preferences', () => {
  it('applies theme, text size, and contrast to the document', async () => {
    renderApp();
    await screen.findAllByRole('article');

    fireEvent.click(screen.getByRole('button', { name: /display settings/i }));

    fireEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    fireEvent.click(screen.getByRole('button', { name: 'Large' }));
    expect(document.documentElement).toHaveAttribute('data-font-scale', 'lg');

    fireEvent.click(screen.getByRole('switch', { name: /high contrast/i }));
    expect(document.documentElement).toHaveAttribute('data-contrast', 'high');
    expect(localStorage.getItem('gov-announcements:preferences')).toContain('dark');
  });
});
