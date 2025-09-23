import { Component } from '@angular/core';
import { Career } from '../../../models/career.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-my-favorites',
  imports: [],
  templateUrl: './my-favorites.component.html',
  styleUrl: './my-favorites.component.css'
})
export class MyFavoritesComponent {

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
  }

}
