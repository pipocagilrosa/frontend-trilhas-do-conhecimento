import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { finalize, Observable } from "rxjs";
import { SharedService } from "../../shared/services/shared.service";

export function httpInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {

    console.log('interceptor started')
    const sharedService = inject(SharedService)

    sharedService.showLoadingIcon()

    return next(req).pipe(
        finalize(() => {
            setTimeout(() => {
                sharedService.hideLoadingIcon();
            }, 1700);
        })
    );
}