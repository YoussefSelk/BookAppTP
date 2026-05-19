import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { BOOK_CATEGORIES, Book } from '../../book';

export type BookFormData = Book | null;

@Component({
  selector: 'app-book-form',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<BookForm>);
  readonly data = inject<BookFormData>(MAT_DIALOG_DATA, { optional: true });
  readonly currentYear = new Date().getFullYear();

  readonly categories = BOOK_CATEGORIES;

  readonly form = this.formBuilder.nonNullable.group({
    titre: [this.data?.titre ?? '', [Validators.required, Validators.maxLength(120)]],
    auteur: [this.data?.auteur ?? '', [Validators.required, Validators.maxLength(120)]],
    categorie: [this.data?.categorie ?? 'Roman', Validators.required],
    annee: [
      this.data?.annee ?? this.currentYear,
      [Validators.required, Validators.min(1), Validators.max(this.currentYear + 1)],
    ],
    disponible: [this.data?.disponible ?? true],
    cover: [this.data?.cover ?? '', Validators.maxLength(500)],
    rating: [this.data?.rating ?? 0, [Validators.min(0), Validators.max(5)]],
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const book = {
      ...value,
      titre: value.titre.trim(),
      auteur: value.auteur.trim(),
      id: this.data?.id,
      cover: value.cover.trim() || undefined,
      rating: Number(value.rating) || 0,
    };

    this.dialogRef.close(book);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
