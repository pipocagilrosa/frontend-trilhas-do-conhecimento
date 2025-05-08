import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { studentAreaRoutes } from "./student-area.routes";
import { MyCareersComponent } from "./pages/my-careers/my-careers.component";

@NgModule({
    declarations: [
      MyCareersComponent
    ],
    imports: [
      RouterModule.forChild(studentAreaRoutes)
    ]
  })

  export class StudentAreaModule {}