import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { studentAreaRoutes } from "./student-area.routes";
import { MyCareersComponent } from "./pages/my-careers/my-careers.component";
import { CommonModule } from "@angular/common";
import { MyTrailComponent } from "./pages/my-trail/my-trail.component";

@NgModule({
    declarations: [
      MyCareersComponent,
      MyTrailComponent
    ],
    imports: [
      RouterModule.forChild(studentAreaRoutes),
      CommonModule
    ]
  })

  export class StudentAreaModule {}