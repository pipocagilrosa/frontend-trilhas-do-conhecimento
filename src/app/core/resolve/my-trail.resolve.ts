import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { Observable, tap } from "rxjs";
import { Career } from "../../models/career.model";
import { RequestService } from "../http/request.service";
import { SessionService } from "../../shared/services/session.service";

@Injectable({ providedIn: 'root' })
export class MyTrailResolver implements Resolve<Career> {

  constructor(
    private requestService: RequestService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Career | Observable<Career> | Promise<Career> {
    const id = route.paramMap.get('trailId')
    const path = `career-tracks/my-enrollments/${id}`
    const auth: any = sessionStorage.getItem('auth')
    return this.requestService.get<Career>(true, path, auth)
  }

}