import { Component } from '@angular/core';
import { Register } from '../../../models/register.model';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RequestService } from '../../../core/http/request.service';
import { SharedService } from '../../../shared/services/shared.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  
  private readonly authenticationKey = 'auth';
  private readonly subKey = 'sub';

  hide = true

  register: Register

  loginData!: FormGroup
  
  loginError: boolean = false

  constructor(
    private requests: RequestService,
    private fb: FormBuilder,
    private shareService: SharedService,
    private router: Router
  ) {
    this.register = new Register()
  }

  ngOnInit(): void {
    this.createForm()
    this.loginError = this.shareService.isLoginError();
    this.shareService.clearLoginError(); 
  }

  createForm() {
    this.loginData = this.fb.group({
      email: new FormControl('', [
        Validators.required
      ]),
      password: new FormControl('', [
        Validators.required
      ])
    })
  }

  handleLoginError(): void {
    this.shareService.handleLoginError();
  }

  enter() {
    if(this.loginData.valid) {
      let auth
      let sub
      this.register = {
        email: this.loginData.value.email,
        password: this.loginData.value.password
      }
      this.requests.post<Register>(this.register, "auth/login", false).subscribe({
        next: (data: any) => {
          auth = data.token
          sub = data.sub
          sessionStorage.setItem(this.authenticationKey, auth)
          sessionStorage.setItem(this.subKey, sub)
          this.router.navigate(['user-data/view'])
        },
        error: (err) => {
          this.handleLoginError()
          window.location.reload();
        }
      })
    } 
  }

  scrollToRegister() {
    this.router.navigate(['register'])
  }
}
