import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { MyTrailComponent } from './student-area/pages/my-trail/my-trail.component';

export const routes: Routes = [
  {
    path: '',
    component: MyTrailComponent
    // component: MainLayoutComponent,
    // children: [
    //   {
    //     path: '', loadChildren: () => import('./home/home.module').then(m => m.HomeModule)
    //   }
    // ]
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./register/register.module').then(m => m.RegisterModule)
  },
  {
    path: 'student',
    component: MainLayoutComponent,
    children: [
      {
        path: '', loadChildren: () => import('./student-area/student-area.module').then(m => m.StudentAreaModule)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
