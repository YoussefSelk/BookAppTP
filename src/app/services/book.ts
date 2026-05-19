import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { BOOK_CATEGORIES, Book, BookCategory } from '../book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private readonly storageKey = 'book-app-books';
  private readonly maxRating = 5;
  private readonly defaultBooks: Book[] = [
    {
      id: 1,
      titre: 'Le Petit Prince',
      auteur: 'Antoine de Saint-Exupery',
      categorie: 'Roman',
      annee: 1943,
      disponible: true,
      cover: 'https://covers.openlibrary.org/b/isbn/9782070612758-L.jpg',
      rating: 4,
    },
    {
      id: 2,
      titre: 'Clean Code',
      auteur: 'Robert C. Martin',
      categorie: 'Informatique',
      annee: 2008,
      disponible: true,
      cover: 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg',
      rating: 5,
    },
    {
      id: 3,
      titre: 'Une breve histoire du temps',
      auteur: 'Stephen Hawking',
      categorie: 'Science',
      annee: 1988,
      disponible: false,
      cover: 'https://covers.openlibrary.org/b/isbn/9782290006546-L.jpg',
      rating: 3,
    },
    {
      id: 4,
      titre: 'Asterix le Gaulois',
      auteur: 'Rene Goscinny',
      categorie: 'BD',
      annee: 1961,
      disponible: true,
      cover: 'https://covers.openlibrary.org/b/isbn/9782012101333-L.jpg',
      rating: 4,
    },
  ];

  private readonly booksSubject = new BehaviorSubject<Book[]>(this.defaultBooks);

  readonly books$ = this.booksSubject.asObservable();

  constructor() {
    this.booksSubject.next(this.loadFromStorage());
  }

  getBooks() {
    return this.books$;
  }

  getAvailableBooks(): Book[] {
    return this.booksSubject.value.filter((book) => book.disponible);
  }

  getBookById(id: number): Book | undefined {
    return this.booksSubject.value.find((book) => book.id === id);
  }

  addBook(book: Omit<Book, 'id'>): void {
    const books = this.booksSubject.value;
    const nextId = books.length ? Math.max(...books.map((item) => item.id)) + 1 : 1;
    this.booksSubject.next([...books, { ...this.normalizeBook(book, nextId) }]);
    this.saveToStorage();
  }

  updateBook(updatedBook: Book): void {
    const normalizedBook = this.normalizeBook(updatedBook, updatedBook.id);

    this.booksSubject.next(
      this.booksSubject.value.map((book) => (book.id === normalizedBook.id ? normalizedBook : book)),
    );
    this.saveToStorage();
  }

  deleteBook(id: number): void {
    this.booksSubject.next(this.booksSubject.value.filter((book) => book.id !== id));
    this.saveToStorage();
  }

  updateBookCategory(id: number, categorie: BookCategory): void {
    const book = this.getBookById(id);
    if (book) {
      this.updateBook({ ...book, categorie });
    }
  }

  updateBookRating(id: number, rating: number): void {
    const book = this.getBookById(id);
    if (book) {
      this.updateBook({ ...book, rating });
    }
  }

  saveToStorage(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.booksSubject.value));
    } catch {
      // Storage can fail in private browsing or when the quota is full. The in-memory app still works.
    }
  }

  private loadFromStorage(): Book[] {
    if (typeof localStorage === 'undefined') {
      return this.defaultBooks;
    }

    let storedBooks: string | null = null;

    try {
      storedBooks = localStorage.getItem(this.storageKey);
    } catch {
      return this.defaultBooks;
    }

    if (!storedBooks) {
      return this.defaultBooks;
    }

    try {
      const books = JSON.parse(storedBooks);
      if (!Array.isArray(books)) {
        return this.defaultBooks;
      }

      const validBooks = books
        .map((book) => this.parseBook(book))
        .filter((book): book is Book => Boolean(book));

      return validBooks.length ? validBooks : this.defaultBooks;
    } catch {
      return this.defaultBooks;
    }
  }

  private parseBook(value: unknown): Book | null {
    if (!value || typeof value !== 'object') {
      return null;
    }

    const candidate = value as Partial<Book>;
    const id = Number(candidate.id);

    if (!Number.isInteger(id) || id <= 0) {
      return null;
    }

    return this.normalizeBook(candidate, id);
  }

  private normalizeBook(value: Partial<Book>, id: number): Book {
    const currentYear = new Date().getFullYear();
    const title = this.cleanText(value.titre) || 'Livre sans titre';
    const author = this.cleanText(value.auteur) || 'Auteur inconnu';
    const category = BOOK_CATEGORIES.includes(value.categorie as BookCategory)
      ? (value.categorie as BookCategory)
      : 'Roman';
    const year = Number(value.annee);
    const rating = Number(value.rating);
    const cover = this.cleanText(value.cover);

    return {
      id,
      titre: title,
      auteur: author,
      categorie: category,
      annee: Number.isInteger(year) && year > 0 && year <= currentYear + 1 ? year : currentYear,
      disponible: Boolean(value.disponible),
      cover: cover || undefined,
      rating: Number.isFinite(rating)
        ? Math.min(this.maxRating, Math.max(0, Math.round(rating)))
        : 0,
    };
  }

  private cleanText(value: unknown): string {
    return typeof value === 'string' ? value.trim() : '';
  }
}
