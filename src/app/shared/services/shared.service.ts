import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  private readonly loginErrorKey = 'loginError';

  private loadingSubject = new BehaviorSubject<Boolean>(false)

  loadingRequested$ = this.loadingSubject.asObservable()

  constructor() { }

  showLoadingIcon() {
    this.loadingSubject.next(true)
  }

  hideLoadingIcon() {
    this.loadingSubject.next(false)
  }

  handleLoginError(): void {
    sessionStorage.setItem(this.loginErrorKey, 'true');
  }

  clearLoginError(): void {
    sessionStorage.removeItem(this.loginErrorKey);
  }

  isLoginError(): boolean {
    return sessionStorage.getItem(this.loginErrorKey) === 'true';
  }

}
