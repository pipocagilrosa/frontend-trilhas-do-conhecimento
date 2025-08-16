import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, Router } from '@angular/router';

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
    private activatedRoute: ActivatedRoute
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
    console.log(this.intermediateTopics)
    console.log(this.beginnerTopics)
    console.log(this.advancedTopics)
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

}
