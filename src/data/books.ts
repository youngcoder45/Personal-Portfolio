import data from './books.json';

export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  tag: string;
  year: number;
  note: string;
  /** Real accent colour sampled from the cover. */
  color?: string;
  /** Real spine/dominant colour sampled from the cover. */
  spineColor?: string;
  /** Cover image path, relative to /public. */
  cover?: string;
  spine?: string;
  coverSourceUrl?: string;
  status?: string;
};

/**
 * Curated bookshelf confirmed by the owner on 2026-11-12.
 * Real reading list - no invented star ratings, dates, or progress percentages.
 * Colours and covers come from data/books.json (see the /data dump).
 */
export const books: Book[] = data.books as Book[];
