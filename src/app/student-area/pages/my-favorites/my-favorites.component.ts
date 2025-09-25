import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Course } from '../../../models/course.model';

@Component({
  selector: 'app-my-favorites',
  standalone: false,
  templateUrl: './my-favorites.component.html',
  styleUrl: './my-favorites.component.css'
})
export class MyFavoritesComponent {

  courses!: Course[]
  beginnerTopics = []
  intermediateTopics = []
  advancedTopics = []
  currentList: any = []
  selectedLevel: 'beginner' | 'intermediate' | 'advanced' = 'beginner'

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ courses }) => {
      console.log(courses)
      this.courses = courses
    })
  }

}
