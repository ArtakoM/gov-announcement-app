export function capitalizeWords(value: string): string {
  return value
    .split(/(\s+)/)
    .map((part) => (/\s/.test(part) || part === '' ? part : part[0].toUpperCase() + part.slice(1)))
    .join('');
}
