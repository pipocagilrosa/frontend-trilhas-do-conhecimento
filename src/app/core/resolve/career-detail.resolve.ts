import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { Observable, tap } from "rxjs";
import { Career } from "../../models/career.model";
import { RequestService } from "../http/request.service";
import { SessionService } from "../../shared/services/session.service";

@Injectable({ providedIn: 'root' })
export class CareerDetailResolver implements Resolve<Career> {

  hasAuth: any

  constructor(
    private requestService: RequestService,
    private sessionService: SessionService
  ) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Career | Observable<Career> | Promise<Career> {
    this.hasAuth = this.sessionService.hasAuth()

    const id = route.paramMap.get('careerId')
    let path = ''
    let authorized: any
    if(this.hasAuth) {
      path = `career-tracks/${id}/categories/authenticated`
      authorized = true
    } else {
      path = `career-tracks/${id}/categories`
      authorized = false
    }
    const auth: any = sessionStorage.getItem('auth')
    return this.requestService.get<Career>(authorized, path, auth)
  }
 
}