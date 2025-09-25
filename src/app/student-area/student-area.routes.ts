import { Routes } from '@angular/router';
import { MyCareersComponent } from './pages/my-careers/my-careers.component';
import { MyCareersResolver } from '../core/resolve/my-careers.resolve';
import { MyTrailComponent } from './pages/my-trail/my-trail.component';
import { MyTrailResolver } from '../core/resolve/my-trail.resolve';
import { MyFavoritesComponent } from './pages/my-favorites/my-favorites.component';
import { MyFavoritesResolver } from '../core/resolve/my-favorites.resolve';
// import { DashboardComponent } from './pages/dashboard.component';
// import { ProfileComponent } from './pages/profile.component';
// import { AuthGuard } from '../core/auth/auth.guard';

export const studentAreaRoutes: Routes = [
  {
    // path: '',
    // // canActivateChild: [AuthGuard],
    // children: [
    // //   { path: 'dashboard', component: DashboardComponent },
    // //   { path: 'profile', component: ProfileComponent }
    // ]
    path: ':studentId/my-list',
    component: MyCareersComponent,
    resolve: {
      careers: MyCareersResolver
    }
  },
  {
    path: ':studentId/my-favorites',
    component: MyFavoritesComponent,
    resolve: {
      courses: MyFavoritesResolver
    }
  },
  {
    path: ':studentId/my-trail/:trailId',
    component: MyTrailComponent,
    resolve: {
      career: MyTrailResolver
    }
  }
];
