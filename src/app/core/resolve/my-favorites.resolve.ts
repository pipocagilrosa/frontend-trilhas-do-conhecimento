import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { Observable, tap } from "rxjs";
import { Career } from "../../models/career.model";
import { RequestService } from "../http/request.service";
import { SessionService } from "../../shared/services/session.service";
import { Course } from "../../models/course.model";

@Injectable({ providedIn: 'root' })
export class MyFavoritesResolver implements Resolve<Course[]> {

  constructor(
    private requestService: RequestService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Course[] | Observable<Course[]> | Promise<Course[]> {
    const auth: any = sessionStorage.getItem('auth')
    const sub: any = sessionStorage.getItem('sub')
    const path = `user/${sub}/favorite-courses`
    return this.requestService.get<Course[]>(true, path, auth)
  }

}