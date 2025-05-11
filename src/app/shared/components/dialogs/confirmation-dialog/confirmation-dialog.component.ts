import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Register } from '../../../../models/register.model';
import { ValidatorService } from '../../../services/validator.service';
import { RequestService } from '../../../../core/http/request.service';
import { Router } from '@angular/router';
import { SessionService } from '../../../services/session.service';

@Component({
  selector: 'app-confirmation-dialog',
  imports: [
    MatIconModule,
    CommonModule,
    MatDialogModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.css'
})
export class ConfirmationDialogComponent {

  constructor(
    public dialogRef: DialogRef<ConfirmationDialogComponent>,
    private router: Router
    ) {
  }

  navigateTo() {
    this.dialogRef.close()
    const studentId = sessionStorage.getItem('sub')
    const path = `student/${studentId}/my-list`
    this.router.navigate([path])
  }

  close() {
    this.dialogRef.close()
  }
}
