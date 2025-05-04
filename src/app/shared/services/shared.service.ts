import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  private loadingSubject = new BehaviorSubject<Boolean>(false)

  loadingRequested$ = this.loadingSubject.asObservable()

  constructor() { }

  showLoadingIcon() {
    this.loadingSubject.next(true)
  }

  hideLoadingIcon() {
    this.loadingSubject.next(false)
  }

}
