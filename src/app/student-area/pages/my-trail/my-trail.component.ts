import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { RequestService } from '../../../core/http/request.service';

@Component({
  selector: 'app-my-trail',
  standalone: false,
  templateUrl: './my-trail.component.html',
  styleUrl: './my-trail.component.css'
})
export class MyTrailComponent {

  career!: Career
  beginnerTopics = []
  intermediateTopics = []
  advancedTopics = []
  currentList: any = []
  selectedLevel: 'beginner' | 'intermediate' | 'advanced' = 'beginner'

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private requestService: RequestService,
    private route: ActivatedRouteSnapshot
  ) {
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ career }) => {
      this.career = career
    })

    this.beginnerTopics = this.career.topics.filter((t: any) => t.level === "Iniciante")
    this.intermediateTopics = this.career.topics.filter((t: any) => t.level === "Intermediário")
    this.advancedTopics = this.career.topics.filter((t: any) => t.level === "Avançado")
  
    this.currentList = this.beginnerTopics
  }

  changeLevel(level: 'beginner' | 'intermediate' | 'advanced') {
    this.selectedLevel = level

    switch (level) {
      case 'beginner':
        this.currentList = this.beginnerTopics
        break
      case 'intermediate':
        this.currentList = this.intermediateTopics
        break
      case 'advanced':
        this.currentList = this.advancedTopics
        break
    }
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
        const id = this.route.paramMap.get('trailId')
        path = `career-tracks/my-enrollments/${id}`
        this.reloadInfo(path, auth)
      }
    })
  }

  reloadInfo(path: string, auth: string) {
    this.requestService.get<Career>(true, path, auth).subscribe({
      next: (career) => {
        this.career = career
      }
    })
  }

}
