import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedService } from './shared/services/shared.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {

  showLoadingIcon!: Boolean

  constructor(private sharedService: SharedService) {}

  ngOnInit(): void {
    this.sharedService.loadingRequested$.subscribe((value) => {
      this.showLoadingIcon = value
    })
  }

  title = 'trilhas-do-conhecimento';
}
