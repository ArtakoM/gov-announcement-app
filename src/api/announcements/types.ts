import { CATEGORIES } from './consts';

export interface RawPost {
  id: number;
  title: string;
  body: string;
}

export type Category = (typeof CATEGORIES)[number];

export type CategoryFilter = 'All' | Category;

export interface Announcement {
  id: number;
  title: string;
  body: string;
  category: Category;
  isUrgent: boolean;
}
