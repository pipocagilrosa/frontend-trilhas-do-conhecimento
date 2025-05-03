import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { Observable, tap } from "rxjs";
import { Career } from "../../models/career.model";
import { RequestService } from "../http/request.service";

@Injectable({ providedIn: 'root' })
export class CareerDetailResolver implements Resolve<Career> {

  constructor(private requestService: RequestService) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Career | Observable<Career> | Promise<Career> {
    const id = route.paramMap.get('careerId')
    const path = `career-tracks/${id}/categories`
    return this.requestService.get<Career>(false, path)
  }
 
}