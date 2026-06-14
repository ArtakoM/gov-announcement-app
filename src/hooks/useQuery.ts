import { useCallback, useEffect, useSyncExternalStore } from 'react';

export type QueryStatus = 'idle' | 'loading' | 'success' | 'error';

type QueryFn<T> = () => Promise<T>;

interface QueryState<T> {
  data: T | undefined;
  status: QueryStatus;
  error: Error | null;
  promise: Promise<void> | null;
}

interface UseQueryOptions<T> {
  enabled?: boolean;
  initialData?: T;
}

export interface UseQueryResult<T> {
  data: T | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
}

const cache = new Map<string, QueryState<unknown>>();
const listeners = new Map<string, Set<() => void>>();

function ensureState<T>(key: string): QueryState<T> {
  let state = cache.get(key);
  if (!state) {
    state = { data: undefined, status: 'idle', error: null, promise: null };
    cache.set(key, state);
  }
  return state as QueryState<T>;
}

function notify(key: string): void {
  listeners.get(key)?.forEach((listener) => listener());
}

function patchState<T>(key: string, partial: Partial<QueryState<T>>): void {
  cache.set(key, { ...ensureState<T>(key), ...partial });
  notify(key);
}

function subscribe(key: string, listener: () => void): () => void {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(listener);
  return () => {
    set?.delete(listener);
  };
}

function runQuery<T>(key: string, queryFn: QueryFn<T>): Promise<void> {
  const existing = ensureState<T>(key);
  if (existing.promise) return existing.promise;

  const promise = (async () => {
    patchState<T>(key, { status: 'loading', error: null });
    try {
      const data = await queryFn();
      patchState<T>(key, { data, status: 'success', error: null, promise: null });
    } catch (caught) {
      const error = caught instanceof Error ? caught : new Error('Request failed');
      patchState<T>(key, { status: 'error', error, promise: null });
    }
  })();

  patchState<T>(key, { promise });
  return promise;
}

export function getQueryData<T>(key: string): T | undefined {
  return cache.get(key)?.data as T | undefined;
}

export function clearQueryCache(): void {
  const keys = [...listeners.keys()];
  cache.clear();
  keys.forEach(notify);
  listeners.clear();
}

export function useQuery<T>(
  key: string,
  queryFn: QueryFn<T>,
  options: UseQueryOptions<T> = {},
): UseQueryResult<T> {
  const { enabled = true, initialData } = options;

  const state = useSyncExternalStore(
    (listener) => subscribe(key, listener),
    () => ensureState<T>(key),
    () => ensureState<T>(key),
  );

  useEffect(() => {
    if (!enabled) return;
    if (ensureState<T>(key).status === 'idle') {
      void runQuery(key, queryFn);
    }
  }, [key, enabled]);

  const refetch = useCallback(() => {
    void runQuery(key, queryFn);
  }, [key, queryFn]);

  const data = state.data ?? initialData;
  const isLoading =
    state.status === 'loading' || (enabled && state.status === 'idle' && data === undefined);

  return {
    data,
    isLoading,
    isError: state.status === 'error',
    error: state.error,
    refetch,
  };
}
