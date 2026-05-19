import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Book } from '../../book';
import { BookForm } from '../../components/book-form/book-form';
import { Rating } from '../../components/rating/rating';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-book-detail',
  imports: [AsyncPipe, RouterLink, MatButtonModule, MatCardModule, MatIconModule, Rating],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly bookService = inject(BookService);
  imageFailed = false;

  readonly book$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    map((id) => this.bookService.getBookById(id)),
  );

  updateRating(book: Book, rating: number): void {
    this.bookService.updateBookRating(book.id, rating);
  }

  openEditDialog(book: Book): void {
    const dialogRef = this.dialog.open(BookForm, { data: book });

    dialogRef.afterClosed().subscribe((updatedBook: Book | undefined) => {
      if (updatedBook) {
        this.bookService.updateBook(updatedBook);
      }
    });
  }

  deleteBook(book: Book): void {
    const confirmed = window.confirm(`Supprimer "${book.titre}" de la bibliotheque ?`);

    if (!confirmed) {
      return;
    }

    this.bookService.deleteBook(book.id);
    this.goBack();
  }

  goBack(): void {
    this.router.navigate(['/books']);
  }
}
