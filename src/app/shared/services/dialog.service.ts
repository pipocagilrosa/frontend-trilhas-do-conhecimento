import { Injectable } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { MatDialog } from '@angular/material/dialog';
import { AnimationDialogComponent } from '../components/dialogs/animation-dialog/animation-dialog.component';

@Injectable({
  providedIn: 'root'
})
export class DialogService {

  successMessage: boolean = true

  constructor(private dialog: MatDialog, private dialogTest: Dialog) { }

  openDialog(successMessage: boolean, email: string, password: string) {
    this.dialogTest.open(AnimationDialogComponent, {
      panelClass: 'test',
      width: '494px',
      height: '314px',
      data: {
        successMessage: successMessage,
        email: email,
        password: password
      }
    })
  }
}
