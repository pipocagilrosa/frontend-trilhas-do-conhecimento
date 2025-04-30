import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, Router } from '@angular/router';
import { RequestService } from '../../../core/http/request.service';

@Component({
  selector: 'app-career-detail',
  standalone: false,
  templateUrl: './career-detail.component.html',
  styleUrl: './career-detail.component.css'
})
export class CareerDetailComponent {

  career?: Career

  constructor(
    private router: Router,
    private request: RequestService,
    private activatedRoute: ActivatedRoute
  ) {
      this.career = new Career()
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ career }) => {
      this.career = career
    })
  }

}
