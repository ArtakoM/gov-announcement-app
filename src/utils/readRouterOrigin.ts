export function readRouterOrigin(state: unknown): string | undefined {
  if (typeof state === 'object' && state !== null && 'from' in state) {
    const from = (state as { from?: unknown }).from;
    if (typeof from === 'string') return from;
  }
  return undefined;
}
