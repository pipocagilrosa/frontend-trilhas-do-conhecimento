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
    console.log(`${sessionStorage.getItem('sub')}/my-trail/ae22a857-4dc1-49ae-a874-6a4beff74f4b`)
    this.router.navigate([`${sessionStorage.getItem('sub')}/my-trail/ae22a857-4dc1-49ae-a874-6a4beff74f4b`])
  }
}
