import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RequestService {

  httpHeaders: HttpHeaders = new HttpHeaders({ 'Content-Type': 'application/json' });

  url = 'https://trilhaconhecimento-8t7r7pfe.b4a.run/'
  constructor(private http: HttpClient) { }

  setAuthorization(auth?: string) {
    let headers = this.httpHeaders
    if (auth) {
      headers = headers.append('Authorization', `Bearer ${auth}`)
    }
    return headers
  }

  post<T>(param: T, path: string, authorized: boolean, auth?: string): Observable<T> {
    return this.http.post<T>(`${this.url}${path}`, param, {
      headers: authorized ? this.setAuthorization(auth) : this.httpHeaders
    })
  }
 
  get<T>(authorized: boolean, path: string, auth?: string, params?: { [key: string]: any }): Observable<T> {
    return this.http.get<T>(`${this.url}${path}`, {
      headers: authorized ? this.setAuthorization(auth) : this.httpHeaders,
      params: params 
    })
  }

  delete<T>(id: string, auth: string, path: string): Observable<T> {
    return this.http.delete<T>(`${this.url}user/${id}/${path}`, { headers: this.setAuthorization(auth) })
  }

  put<T>(authorized: boolean, param: T, auth: string, path: string): Observable<T> {
    return this.http.put<T>(`${this.url}${path}`, param, {
        headers: authorized ? this.setAuthorization(auth) : this.httpHeaders
      })
  }


}


