import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Course } from '../../../models/course.model';
import { RequestService } from '../../../core/http/request.service';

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
    private activatedRoute: ActivatedRoute,
    private requestService: RequestService
  ) {
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ courses }) => {
      this.courses = courses
    })
  }

  completeCourse(completed: boolean, courseId: any) {
    const auth: any = sessionStorage.getItem('auth')
    const sub: any = sessionStorage.getItem('sub')
    let path = `user/${sub}/course/${courseId}/completed`
    const body = {
      completed: completed
    };

    this.requestService.put<any>(true, body, auth, path).subscribe({
      next: () => {
        path = `user/${sub}/favorite-courses`
        this.reloadInfo(path, auth)
      }
    })
  }

  favoriteCourse(favorite: boolean, courseId: any) {
    const auth: any = sessionStorage.getItem('auth')
    const sub: any = sessionStorage.getItem('sub')
    let path = `user/${sub}/course/${courseId}/favorite`
    const body = {
      favorite: favorite
    };

    this.requestService.put<any>(true, body, auth, path).subscribe({
      next: () => {
        path = `user/${sub}/favorite-courses`
        this.reloadInfo(path, auth)
      }
    })
  }

  reloadInfo(path: string, auth: string) {
    this.requestService.get<Course[]>(true, path, auth).subscribe({
      next: (courses) => {
        this.courses = courses;
      }
    })
  }

}
