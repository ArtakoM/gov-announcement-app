import { CATEGORIES } from '@/api/announcements/consts';
import type { CategoryFilter } from '@/api/announcements/types';

export const CATEGORY_OPTIONS: CategoryFilter[] = ['All', ...CATEGORIES];

export function isCategoryFilter(value: string): value is CategoryFilter {
  return (CATEGORY_OPTIONS as readonly string[]).includes(value);
}

export function parseCategoryFilter(value: string | null): CategoryFilter {
  return value && isCategoryFilter(value) ? value : 'All';
}
