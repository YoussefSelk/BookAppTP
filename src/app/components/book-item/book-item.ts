import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Book } from '../../book';

@Component({
  selector: 'app-book-item',
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './book-item.html',
  styleUrl: './book-item.css',
})
export class BookItem implements OnChanges {
  @Input({ required: true }) book!: Book;
  @Output() deleteBook = new EventEmitter<number>();
  @Output() editBook = new EventEmitter<Book>();

  imageFailed = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['book']) {
      this.imageFailed = false;
    }
  }
}
