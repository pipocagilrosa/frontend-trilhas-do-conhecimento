import { Component, OnInit } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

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

  goTo() {
    this.router.navigate([`student/${sessionStorage.get('sub')}/my-list`])
  
}
