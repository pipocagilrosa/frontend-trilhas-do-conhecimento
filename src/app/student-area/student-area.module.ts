import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { studentAreaRoutes } from "./student-area.routes";
import { MyCareersComponent } from "./pages/my-careers/my-careers.component";
import { CommonModule } from "@angular/common";
import { MyTrailComponent } from "./pages/my-trail/my-trail.component";
import { MyFavoritesComponent } from "./pages/my-favorites/my-favorites.component";
import { TrailStatusPipe } from "../pipe/trail-status.pipe";
import { FormsModule } from "@angular/forms";

@NgModule({
    declarations: [
      MyCareersComponent,
      MyTrailComponent,
      MyFavoritesComponent,
      TrailStatusPipe
    ],
    imports: [
      RouterModule.forChild(studentAreaRoutes),
      CommonModule,
      FormsModule
    ],
    exports: [
  FormsModule
]
  })

  export class StudentAreaModule {}