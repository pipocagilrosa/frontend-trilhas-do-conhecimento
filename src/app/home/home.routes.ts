import { Routes } from '@angular/router';
import { CareerDetailComponent } from './pages/career-detail/career-detail.component';
import { CareerOverviewComponent } from './pages/career-overview/career-overview.component';

export const homeRoutes: Routes = [
  {
    path: '',
    component: CareerOverviewComponent
  },
  {
    path: 'career/:id',
    component: CareerDetailComponent
  }
];