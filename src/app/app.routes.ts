import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./home/home.routes').then(m => m.homeRoutes)
      },
      {
        path: 'login',
        loadChildren: () => import('./login/login.routes').then(m => m.loginRoutes)
      },
      {
        path: 'register',
        loadChildren: () => import('./register/register.routes').then(m => m.registerRoutes)
      },
      {
        path: 'student',
        loadChildren: () => import('./student-area/student-area.routes').then(m => m.studentAreaRoutes)
      },
      {
        path: '**',
        redirectTo: ''
      }
];
