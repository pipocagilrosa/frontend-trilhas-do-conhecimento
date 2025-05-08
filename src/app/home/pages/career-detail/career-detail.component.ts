import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, Router } from '@angular/router';
import { RequestService } from '../../../core/http/request.service';
import { SessionService } from '../../../shared/services/session.service';

@Component({
  selector: 'app-career-detail',
  standalone: false,
  templateUrl: './career-detail.component.html',
  styleUrl: './career-detail.component.css'
})
export class CareerDetailComponent {

  career?: Career
  buttonTitle: string = 'Inscreva-se na Trilha'
  hasAuth: boolean = false
  subscribed: any = false

  constructor(
    private activatedRoute: ActivatedRoute,
    private sessionService: SessionService,
    private router: Router
  ) {
      this.career = new Career()
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ career }) => {
      this.career = career
    })
    this.hasAuth = this.sessionService.hasAuth()

    this.subscribed = this.career!.subscribed 
    if(this.hasAuth) {
      if(this.subscribed) {
        this.buttonTitle = 'Acesse sua trilha'
      }
    }
  }

  navigateTo() {
    if(this.hasAuth) {
      if(this.subscribed) {
        this.router.navigate(['student'])
      } else {
        // criar pop-up de inscrição e fazer post 
        this.router.navigate(['student'])
      }
    } else {
      this.router.navigate(['login'])
    }
  }

}
