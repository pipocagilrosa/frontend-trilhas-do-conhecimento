import { Component, Inject } from '@angular/core';
import { Register } from '../../../../models/register.model';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ValidatorService } from '../../../services/validator.service';
import { RequestService } from '../../../../core/http/request.service';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { SessionService } from '../../../services/session.service';

@Component({
  selector: 'app-animation-dialog',
  imports: [
    MatIconModule,
    CommonModule,
    MatDialogModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './animation-dialog.component.html',
  styleUrl: './animation-dialog.component.css'
})
export class AnimationDialogComponent {
  
  register: Register
  successMessage: any

  constructor(
    public dialogRef: DialogRef<AnimationDialogComponent>,
    private validator: ValidatorService,
    @Inject(DIALOG_DATA) public data: any,
    private requests: RequestService,
    private router: Router,
    private sessionService: SessionService
    ) {
      this.register = new Register()
      this.successMessage = this.data.successMessage
  }

  navigateTo() {
    this.dialogRef.close()
    const studentId = sessionStorage.getItem('sub')
    const path = `student/${studentId}/my-list`
    this.router.navigate([path])
  }

  ngOnInit(): void {
      if (this.successMessage) {
        let auth
      let sub
      this.register = {
        email: this.data.email,
        password: this.data.password
      }
      this.requests.post<Register>(this.register, "auth/login", false).subscribe({
        next: (data: any) => {
          auth = data.token
          sub = data.sub
          this.sessionService.setAuth(auth, sub)
          // this.router.navigate(['user-data/view'])
        },
        error: (err) => {

        }
      })
      }
  }

  close() {
    this.dialogRef.close()
  }
}
