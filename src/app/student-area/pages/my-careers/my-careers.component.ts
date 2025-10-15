import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Career } from '../../../models/career.model';

@Component({
  selector: 'app-my-careers',
  standalone: false,
  templateUrl: './my-careers.component.html',
  styleUrl: './my-careers.component.css'
})
export class MyCareersComponent {

  careerList: Array<Career> = []
  status: any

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

  goToComponent(careerId: any) {    
    this.router.navigate([`student/${sessionStorage.getItem('sub')}/my-trail/${careerId}`])
  }
}
