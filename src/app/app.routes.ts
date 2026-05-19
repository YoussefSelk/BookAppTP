import { Routes } from '@angular/router';
import { BookList } from './components/book-list/book-list';
import { BookDetail } from './pages/book-detail/book-detail';
import { NotFound } from './pages/not-found/not-found';
import { StatsPage } from './pages/stats-page/stats-page';
import { statsGuard } from './stats.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'books', component: BookList },
  { path: 'books/:id', component: BookDetail },
  { path: 'stats', component: StatsPage, canActivate: [statsGuard] },
  { path: '**', component: NotFound },
];
