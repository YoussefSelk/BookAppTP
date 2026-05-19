import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { map } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { BOOK_CATEGORIES } from '../../book';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-stats-page',
  imports: [AsyncPipe, MatCardModule],
  templateUrl: './stats-page.html',
  styleUrl: './stats-page.css',
})
export class StatsPage {
  private readonly bookService = inject(BookService);

  readonly stats$ = this.bookService.getBooks().pipe(
    map((books) => {
      const total = books.length;
      const available = books.filter((book) => book.disponible).length;
      const averageRating = total
        ? books.reduce((sum, book) => sum + (book.rating ?? 0), 0) / total
        : 0;

      return {
        total,
        available,
        borrowed: total - available,
        averageRating: averageRating.toFixed(1),
        categories: BOOK_CATEGORIES.map((category) => ({
          category,
          count: books.filter((book) => book.categorie === category).length,
        })),
      };
    }),
  );
}
