import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { CareerDetailComponent } from './pages/career-detail/career-detail.component';
import { CareerOverviewComponent } from './pages/career-overview/career-overview.component';
import { RouterModule } from '@angular/router';
import { homeRoutes } from './home.routes';

@NgModule({
  declarations: [
    CareerDetailComponent,
    CareerOverviewComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(homeRoutes)
  ]
})
export class HomeModule { }