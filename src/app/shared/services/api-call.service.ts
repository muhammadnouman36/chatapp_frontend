import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiCallService {


  constructor(private http: HttpClient) { }


  //local server
   private baseRoute = environment.apiUrl;


  private _authService = inject(AuthService);

  
  PostCallWithoutToken(Payload: any, apiroute: string): Observable<any> {
    const headers = new HttpHeaders({ "Content-Type": "application/json" });
    var finalroute = this.baseRoute + apiroute;
    var response = this.http
      .post<any>(finalroute, Payload, { headers })
      .pipe(catchError(this.handleError));
    return response;
  }


  PostCallWithToken(Payload: any, apiroute: string): Observable<any> {
    // const tokenTypes = ["googleToken", "facebookToken", "emailToken"];
    let token: string | null = null;
    token = this._authService.getToken();

    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    });

    headers.set("Authorization", `Bearer ${token}`);
    var finalroute = this.baseRoute + apiroute;
    var response = this.http
      .post<any>(finalroute, Payload, { headers })
      .pipe(catchError(this.handleError));
    return response;
  }


  GetCallWithoutToken(apiroute: string): Observable<any> {
    var apiurl = this.baseRoute + apiroute;
    var response = this.http
      .get<any>(apiurl)
      .pipe(catchError(this.handleError));
    return response;
  }



  GetCallWithToken(apiroute: string): Observable<any> {
    var apiurl = this.baseRoute + apiroute;

    const token = this._authService.getToken();

    // Create headers and append the token
    const headers = new HttpHeaders().set("Authorization", `Bearer ${token}`);
    var response = this.http
      .get<any>(apiurl, { headers })
      .pipe(catchError(this.handleError));
    return response;
  }
  private handleError(error: HttpErrorResponse) {
    if (error.status === 400) {
      return throwError("User already exists");
    } else {
      return throwError("Something went wrong. Please try again later.");
    }
  }
}
