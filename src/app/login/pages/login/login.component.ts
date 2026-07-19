import { Component, inject } from '@angular/core';
import { Register } from '../../../models/register.model';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RequestService } from '../../../core/http/request.service';
import { SharedService } from '../../../shared/services/shared.service';
import { Router } from '@angular/router';
import { SessionService } from '../../../shared/services/session.service';
import { MatDialog} from '@angular/material/dialog';
import { LoginErrorDialogComponent } from '../../../shared/components/dialogs/login-error-dialog/login-error-dialog.component';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  
  hide = true

  register: Register

  loginData!: FormGroup
  
  loginError: boolean = false

  readonly dialog = inject(MatDialog)
  constructor(
    private requests: RequestService,
    private fb: FormBuilder,
    private shareService: SharedService,
    private router: Router,
    private sessionService: SessionService
  ) {
    this.register = new Register()
  }

  ngOnInit(): void {
    this.createForm()
    // this.loginError = this.sessionService.isLoginError();
    // this.sessionService.clearLoginError(); 
  }

  createForm() {
    this.loginData = this.fb.group({
      email: new FormControl(''),
      password: new FormControl('')
    })
  }

  handleLoginError(): void {
    this.sessionService.handleLoginError();
  }

  inputTouched() {
    this.setValidation()
    this.loginError = false
  }

  setValidation() {
    if (!this.loginData.get('email')?.hasValidator(Validators.required)) {
      this.loginData.get('email')?.addValidators(
        [
          Validators.required
        ]
      )
      this.loginData.get('password')?.addValidators(
        [
          Validators.required
        ]
      )
    }
  }

  updateValidity() {
    this.loginData.get('email')?.updateValueAndValidity()
    this.loginData.get('password')?.updateValueAndValidity()

    this.loginData.get('email')?.markAsDirty()
    this.loginData.get('password')?.markAsDirty()
  }
  
  enter() {
    this.setValidation()
    this.updateValidity()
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
          this.sessionService.setAuth(auth, sub)
          this.router.navigate([''])
        },
        error: (err) => {
          // this.handleLoginError()
          this.loginError = true
          // window.location.reload();
          this.dialog.open(LoginErrorDialogComponent)
        }
      })
    } 
  }

  scrollToRegister() {
    this.router.navigate(['register'])
  }
}

