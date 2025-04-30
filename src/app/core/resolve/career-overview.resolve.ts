import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { Observable, tap } from "rxjs";
import { Career } from "../../models/career.model";
import { RequestService } from "../http/request.service";

@Injectable({ providedIn: 'root' })
export class CareerOverviewResolver implements Resolve<Career[]> {

  constructor(private requestService: RequestService) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Career[] | Observable<Career[]> | Promise<Career[]> {
    return this.requestService.get<Array<Career>>(false, 'career-tracks')
  }
 
}