import { Routes } from '@angular/router';
import { MyCareersComponent } from './pages/my-careers/my-careers.component';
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
    path: '',
    component: MyCareersComponent
  }
];
