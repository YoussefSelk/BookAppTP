import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Book } from './book';
import { BookForm } from './components/book-form/book-form';
import { BookService } from './services/book';

@Component({
  selector: 'app-root',
  imports: [
    AsyncPipe,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly dialog = inject(MatDialog);
  private readonly bookService = inject(BookService);
  readonly books$ = this.bookService.getBooks();

  openAddDialog(): void {
    const dialogRef = this.dialog.open(BookForm);

    dialogRef.afterClosed().subscribe((book: Omit<Book, 'id'> | undefined) => {
      if (book) {
        this.bookService.addBook(book);
      }
    });
  }
}
