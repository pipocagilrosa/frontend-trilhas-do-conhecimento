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
  private readonly authenticationKey = 'auth';
  private readonly subKey = 'sub';

  constructor(
    public dialogRef: DialogRef<AnimationDialogComponent>,
    private validator: ValidatorService,
    @Inject(DIALOG_DATA) public data: any,
    private requests: RequestService,
    private router: Router
    ) {
      this.register = new Register()
      this.successMessage = this.data.successMessage
  }

  ngOnDestroy(): void {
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
          sessionStorage.setItem(this.authenticationKey, auth)
          sessionStorage.setItem(this.subKey, sub)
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
