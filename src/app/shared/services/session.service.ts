import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  constructor() { }
  
  private readonly loginErrorKey = 'loginError';
  private readonly authenticationKey = 'auth';
  private readonly subKey = 'sub';

  setAuth(auth: string, sub: string): void {
    sessionStorage.setItem(this.authenticationKey, auth);
    sessionStorage.setItem(this.subKey, sub);
  }

  getAuth(): string | null {
    return sessionStorage.getItem(this.authenticationKey);
  }

  getSub(): string | null {
    return sessionStorage.getItem(this.subKey);
  }

  hasAuth(): boolean {
    return sessionStorage.getItem(this.authenticationKey) !== null;
  }

  clearAuth(): void {
    sessionStorage.removeItem(this.authenticationKey);
    sessionStorage.removeItem(this.subKey);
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
