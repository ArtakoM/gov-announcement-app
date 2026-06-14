# Government Announcements Feed

A small web app for browsing, searching, bookmarking, and reading government
announcements. It pulls posts from
[JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) and turns each one
into an "announcement", where the post's id decides its category and whether
it's marked urgent.

Built with React, React Router, TypeScript and Vite. Styling is plain CSS via
CSS Modules. React and React Router are the only runtime dependencies.

## Running it

```
npm install
npm start
```

This starts the dev server at http://localhost:5173. You'll need Node 20.19+
(that's what Vite 8 wants).

Other scripts: `npm run build`, `npm run preview`, `npm test`.

## How it's put together

A few decisions worth explaining:

**Data fetching.** React Query isn't allowed, so there's a small stand-in in
`src/hooks/useQuery.ts`: a keyed in-memory cache plus a `useQuery` hook that
returns `{ data, isLoading, isError, error, refetch }`. Because the cache is
global and keyed, the feed and the bookmarks page share one fetched list, and
the detail page can reuse it. Each backend entity gets its own folder under
`src/api/` (currently just `announcements/`) holding its query, hook, types,
mapper and constants.

**The mapping.** `src/api/announcements/mapper.ts` is the one place a raw post
becomes an announcement: title gets each word capitalized, category comes from
`id % 4`, and it's urgent when `id % 7 === 0`. The list and single-post calls
both go through it, so they can't disagree.

**Detail page.** Clicking an announcement from the feed reads it from the cached
list, with no second request. Deep-linking or refreshing fetches that one post
instead. An id that doesn't exist, or isn't a valid number, shows a "not found"
message.

**Search and category filter live in the URL** (`?q=…&category=…`). That makes
the view shareable, and the browser restores it for free when you press Back
from a detail page.

**Bookmarks** are a list of ids in localStorage behind a small store
(`src/hooks/useBookmarks.ts`), so the count in the nav and the bookmark toggle
on every card stay in sync, including across browser tabs.

There's also a light/dark/high-contrast theme switcher and infinite scroll on
the feed. Neither was in the brief, but they're there.

## Edge cases

A failed fetch shows an error with a Retry button. Empty search results, a
deep-linked id that doesn't exist, a non-numeric id, and malformed API responses
are all handled instead of crashing. If localStorage isn't available (private
mode), bookmarks and preferences just fall back to defaults.

## Known limitations and trade-offs

- The cache lives in memory, so a hard refresh refetches the list.
- The bookmarks page loads the whole list to find bookmarked items rather than
  fetching them individually. It's simpler and warms the cache for the feed; the
  cost is fetching 100 posts to show a few.
- Infinite scroll is just windowing over the already-loaded list, not real
  pagination or row virtualization. Fine for 100 items, not for a huge feed.
- JSONPlaceholder ignores writes, so bookmarks are client-side only.

## Tests

Run `npm test`. There are unit tests for the mapping, the filtering, the
bookmark store and the infinite-scroll math, plus an integration test that
drives the whole app against a mocked fetch (load, search and filter, detail
reuse, error and retry, bookmarks, and the display settings).
