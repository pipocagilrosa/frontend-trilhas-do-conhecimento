import { NgModule } from "@angular/core";
import { LoginComponent } from "./pages/login/login.component";
import { loginRoutes } from "./login.routes";
import { RouterModule } from "@angular/router";
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { CommonModule } from "@angular/common";
import { MatButtonModule } from "@angular/material/button";

@NgModule({
    declarations: [
      LoginComponent
    ],
    imports: [
      RouterModule.forChild(loginRoutes),
      MatFormFieldModule,
      FormsModule,
      ReactiveFormsModule,
      MatIconModule,
      CommonModule,
      MatButtonModule
    ]
  })

  export class LoginModule {}