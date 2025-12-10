import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { RequestService } from '../../../core/http/request.service';

@Component({
  selector: 'app-my-trail',
  standalone: false,
  templateUrl: './my-trail.component.html',
  styleUrls: ['./my-trail.component.css']
  // Alterar para styleUrl em todos os componentes
})
export class MyTrailComponent {

  career!: Career
  beginnerTopics: any
  intermediateTopics: any
  advancedTopics: any
  currentList: any = []
  selectedLevel: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Vazio' = 'Iniciante'
  input = ''
  words: string[] = []

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private requestService: RequestService
  ) {
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ career }) => {
      this.career = career
      if (Array.isArray(this.career.topics)) {
        this.beginnerTopics = this.career.topics.filter((t: any) => t.level === "Iniciante")
        this.intermediateTopics = this.career.topics.filter((t: any) => t.level === "Intermediário")
        this.advancedTopics = this.career.topics.filter((t: any) => t.level === "Avançado")
      }
    })
    this.currentList = this.beginnerTopics
  }

  search() {
    if (this.words.length < 3) {
      if (this.input != '') {
        this.words.push(this.input)
      }

      this.input = ''

      const auth: any = sessionStorage.getItem('auth')
      const sub: any = sessionStorage.getItem('sub')
      let path = 'courses/filter'
      const params: { [key: string]: any } = {
        careerTrackId: this.career.id
      }

      this.words.forEach((value, index) => {
        params[`keyword${index + 1}`] = value;
      });

      this.requestService.get<any>(true, path, auth, params).subscribe({
        next: (topics) => {
          this.currentList = topics
          this.selectedLevel = 'Vazio'
        }
      })
    }

  }

  remove(word: string) {
    this.words = this.words.filter(w => w !== word);
    this.search()
  }

  changeLevel(level: 'Iniciante' | 'Intermediário' | 'Avançado') {
    this.selectedLevel = level

    switch (level) {
      case 'Iniciante':
        this.currentList = this.beginnerTopics
        break
      case 'Intermediário':
        this.currentList = this.intermediateTopics
        break
      case 'Avançado':
        this.currentList = this.advancedTopics
        break
    }
  }

  completeCourse(completed: boolean, courseId: any, currentLevel: any) {
    const auth: any = sessionStorage.getItem('auth')
    const sub: any = sessionStorage.getItem('sub')
    let path = `user/${sub}/course/${courseId}/completed`
    const body = {
      completed: completed
    };

    this.requestService.put<any>(true, body, auth, path).subscribe({
      next: () => {
        const id = this.activatedRoute.snapshot.paramMap.get('trailId')
        path = `career-tracks/my-enrollments/${id}`
        this.reloadInfo(path, auth, currentLevel)
      }
    })
  }

  favoriteCourse(favorite: boolean, courseId: any, currentLevel: any) {
    const auth: any = sessionStorage.getItem('auth')
    const sub: any = sessionStorage.getItem('sub')
    let path = `user/${sub}/course/${courseId}/favorite`
    const body = {
      favorite: favorite
    };

    this.requestService.put<any>(true, body, auth, path).subscribe({
      next: () => {
        const id = this.activatedRoute.snapshot.paramMap.get('trailId')
        path = `career-tracks/my-enrollments/${id}`
        this.reloadInfo(path, auth, currentLevel)
      }
    })
  }

  reloadInfo(path: string, auth: string, currentLevel: any) {
    this.requestService.get<Career>(true, path, auth).subscribe({
      next: (career) => {
        this.career = career
        if (Array.isArray(this.career.topics)) {
          this.beginnerTopics = this.career.topics.filter((t: any) => t.level === "Iniciante")
          this.intermediateTopics = this.career.topics.filter((t: any) => t.level === "Intermediário")
          this.advancedTopics = this.career.topics.filter((t: any) => t.level === "Avançado")
          this.changeLevel(currentLevel)
        }
      }
    })
  }

}
