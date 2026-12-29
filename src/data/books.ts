import data from './books.json';

export type BookshelfCover = {
  /** Cover image path, relative to /public or absolute. */
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type BookshelfSpine = {
  /** Spine image path, relative to /public or absolute. */
  src: string;
  height: number;
  width: number;
};

export type BookshelfBook = {
  id: string;
  title: string;
  author: string;
  cover: BookshelfCover;
  spine: BookshelfSpine;
  year?: number;
  category?: string;
  tag?: string;
  note?: string | null;
  /** Real accent colour sampled from the cover. */
  color?: string;
  /** Real spine/dominant colour sampled from the cover. */
  spineColor?: string;
  status?: string;
};

export type Book = BookshelfBook;

/**
 * Curated bookshelf confirmed by the owner on 2026-11-12.
 * Real reading list - no invented star ratings, dates, or progress percentages.
 * Colours and covers come from data/books.json (see the /data dump).
 */
export const books: BookshelfBook[] = data.books as BookshelfBook[];
