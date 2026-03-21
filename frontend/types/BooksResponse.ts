import type { Book } from "./Book";

export interface BooksResponse {
  books: Book[];
  totalNumBooks: number;
}