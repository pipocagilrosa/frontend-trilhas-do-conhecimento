import { Component, OnInit } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

  isAuthenticated = false
  
  constructor(
    private sessionService: SessionService,
    private router: Router
  ) { }

  ngOnInit(): void {
    console.log(this.sessionService.hasAuth())
    this.isAuthenticated = this.sessionService.hasAuth()
  }

  goBack() {
    window.history.back(); 
  }

  goToStudentArea() {
    const id = sessionStorage.getItem('sub')
    this.router.navigate([`student/${id}/my-list`])
  }

  goToFavoritesArea() {
    const id = sessionStorage.getItem('sub')
    this.router.navigate([`student/${id}/my-favorites`])
  }

  goToHome() {
    this.router.navigate([''])
  }
  
  logOut(){
    this.sessionService.clearAuth()
    this.isAuthenticated = false
    this.goToHome()
  }
}
