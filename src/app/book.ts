export const BOOK_CATEGORIES = ['Roman', 'Informatique', 'Science', 'BD'] as const;

export type BookCategory = (typeof BOOK_CATEGORIES)[number];

export interface Book {
  id: number;
  titre: string;
  auteur: string;
  categorie: BookCategory;
  annee: number;
  disponible: boolean;
  cover?: string;
  rating?: number;
}
