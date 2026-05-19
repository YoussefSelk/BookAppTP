import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { BOOK_CATEGORIES, Book, BookCategory } from '../../book';
import { BookService } from '../../services/book';
import { BookForm } from '../book-form/book-form';
import { BookItem } from '../book-item/book-item';

type BookSortField = 'titre' | 'auteur' | 'annee' | 'rating';

@Component({
  selector: 'app-book-list',
  imports: [
    AsyncPipe,
    DragDropModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    BookItem,
  ],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  private readonly bookService = inject(BookService);
  private readonly dialog = inject(MatDialog);

  readonly books$ = this.bookService.getBooks();
  readonly categories = BOOK_CATEGORIES;
  readonly sortFields: { value: BookSortField; label: string }[] = [
    { value: 'titre', label: 'Titre' },
    { value: 'auteur', label: 'Auteur' },
    { value: 'annee', label: 'Annee' },
    { value: 'rating', label: 'Note' },
  ];
  readonly searchSubject = new BehaviorSubject<string>('');
  readonly sortSubject = new BehaviorSubject<BookSortField>('titre');
  readonly availableOnlySubject = new BehaviorSubject<boolean>(false);
  readonly view$ = combineLatest([
    this.books$,
    this.searchSubject,
    this.sortSubject,
    this.availableOnlySubject,
  ]).pipe(
    map(([books, search, sortField, availableOnly]) => {
      const query = search.trim().toLowerCase();
      const filteredBooks = this.sortBooks(
        books
          .filter((book) =>
            [book.titre, book.auteur, book.categorie, String(book.annee)]
              .join(' ')
              .toLowerCase()
              .includes(query),
          )
          .filter((book) => !availableOnly || book.disponible),
        sortField,
      );

      return {
        books: filteredBooks,
        resultCount: filteredBooks.length,
        total: books.length,
      };
    }),
  );

  getBooksByCategory(books: Book[], category: BookCategory): Book[] {
    return books.filter((book) => book.categorie === category);
  }

  updateSearch(value: string): void {
    this.searchSubject.next(value);
  }

  updateSort(value: BookSortField): void {
    this.sortSubject.next(value);
  }

  updateAvailableOnly(value: boolean): void {
    this.availableOnlySubject.next(value);
  }

  resetSearchAndSort(): void {
    this.searchSubject.next('');
    this.sortSubject.next('titre');
    this.availableOnlySubject.next(false);
  }

  deleteBook(id: number): void {
    const book = this.bookService.getBookById(id);
    const confirmed = window.confirm(
      book ? `Supprimer "${book.titre}" de la bibliotheque ?` : 'Supprimer ce livre ?',
    );

    if (!confirmed) {
      return;
    }

    this.bookService.deleteBook(id);
  }

  openEditDialog(book: Book): void {
    const dialogRef = this.dialog.open(BookForm, { data: book });

    dialogRef.afterClosed().subscribe((updatedBook: Book | undefined) => {
      if (updatedBook) {
        this.bookService.updateBook(updatedBook);
      }
    });
  }

  drop(event: CdkDragDrop<BookCategory>): void {
    const book = event.item.data as Book;
    const category = event.container.data;

    if (book.categorie !== category) {
      this.bookService.updateBookCategory(book.id, category);
    }
  }

  private sortBooks(books: Book[], sortField: BookSortField): Book[] {
    return [...books].sort((firstBook, secondBook) => {
      if (sortField === 'annee') {
        return firstBook.annee - secondBook.annee;
      }

      if (sortField === 'rating') {
        return (secondBook.rating ?? 0) - (firstBook.rating ?? 0);
      }

      return firstBook[sortField].localeCompare(secondBook[sortField], 'fr', {
        sensitivity: 'base',
      });
    });
  }
}
