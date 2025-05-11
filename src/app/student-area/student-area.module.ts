import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { studentAreaRoutes } from "./student-area.routes";
import { MyCareersComponent } from "./pages/my-careers/my-careers.component";
import { CommonModule } from "@angular/common";

@NgModule({
    declarations: [
      MyCareersComponent
    ],
    imports: [
      RouterModule.forChild(studentAreaRoutes),
      CommonModule
    ]
  })

  export class StudentAreaModule {}