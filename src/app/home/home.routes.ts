import { Routes } from '@angular/router';
import { CareerDetailComponent } from './pages/career-detail/career-detail.component';
import { CareerOverviewComponent } from './pages/career-overview/career-overview.component';
import { CareerOverviewResolver } from '../core/resolve/career-overview.resolve';
import { CareerDetailResolver } from '../core/resolve/career-detail.resolve';

export const homeRoutes: Routes = [
  {
    path: '',
    component: CareerOverviewComponent,
    resolve: {
      careers: CareerOverviewResolver
    }
  },
  {
    path: 'career/:careerId',
    component: CareerDetailComponent,
    resolve: {
      career: CareerDetailResolver
    }
  }
];