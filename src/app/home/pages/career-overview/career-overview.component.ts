import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { RequestService } from '../../../core/http/request.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-career-overview',
  standalone: false,
  templateUrl: './career-overview.component.html',
  styleUrl: './career-overview.component.css'
})
export class CareerOverviewComponent {

  careerList: Array<Career> = []

  constructor(
      private request: RequestService,
      private router: Router,
      private activatedRoute: ActivatedRoute
    ) {
    }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ careers }) => {
      console.log(careers)
      this.careerList = careers
      console.log(this.careerList)
    })
  }

  goToComponent(career: Career) {    
    this.router.navigate([`/knowledge-trail/${career.id}`])
  }
}
