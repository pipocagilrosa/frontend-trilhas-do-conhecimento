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
      private router: Router,
      private activatedRoute: ActivatedRoute
    ) {
    }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ careers }) => {
      this.careerList = careers
    })
  }

  goToComponent(career: Career) {    
    this.router.navigate([`/career/${career.id}`])
  }

  scrollTo() {
    const el = document.getElementById('fourth-div');
    el?.scrollIntoView({ behavior: 'smooth' });
  }
}
