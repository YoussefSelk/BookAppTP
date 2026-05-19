import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-rating',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './rating.html',
  styleUrl: './rating.css',
})
export class Rating {
  @Input({ required: true }) rating = 0;
  @Output() ratingChange = new EventEmitter<number>();

  readonly stars = [1, 2, 3, 4, 5];

  setRating(value: number): void {
    this.rating = value;
    this.ratingChange.emit(value);
  }
}
