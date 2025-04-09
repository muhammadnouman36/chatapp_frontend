import { Injectable } from '@angular/core';
import { ApiCallService } from '../api-call.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ApiResponse } from '../../interface/api';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorHandlingService } from '../error-handling.service';
import { SignInPayload, SignUpPayload } from '../../interface/authentication/authentication';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LoginSignUpService {

  constructor(
    private readonly _apiCall: ApiCallService,
    private readonly _spinner: NgxSpinnerService,
    private readonly _toaster : ToastrService,
    private readonly _errorHandler : ErrorHandlingService,
    private readonly _auth : AuthService,
    private readonly router : Router
  ) { }


  public SignInUser(signInPayload: SignInPayload ,isRemember : boolean) {
    this._spinner.show();
    this._apiCall.PostCallWithoutToken(signInPayload, 'UserAutentication/login-user')
    .subscribe((response: ApiResponse) =>
      {
      if (response.responseCode == 200) {
        this.onLoginSucces(response, signInPayload ,isRemember);
      } else {
        this.onLoginFailure(response);
      }
    }, (error) => {
      this._errorHandler.handleHttpError(error as HttpErrorResponse);
    });
  };

  private onLoginSucces(response: ApiResponse, signInPayload?: any, isRemember? : boolean) {
      this._toaster.success(response.responseMessage);
      this._auth.saveToken(response.data.token);
      localStorage.setItem('userDetails', JSON.stringify(response.data));
      this._spinner.hide();
      this.router.navigate([''])
      if (isRemember) {
        this._auth.saveCredentials(signInPayload.mail, signInPayload.password);
      } else {
        this._auth.clearSavedCredentials();
      }
    }
  
  
    private onLoginFailure(response: ApiResponse) {
      this._errorHandler.handleResponseError(response);
      this._spinner.hide();
    }



    public SignUpUser(signUpPayload : SignUpPayload){
      this._apiCall.PostCallWithoutToken(signUpPayload, 'UserAutentication/create-user').subscribe((res) => {
        if (res.responseCode == 200) {
          this._toaster.success(res.responseMessage);
          // this.isSignIn = true;
        } else {
          this._toaster.error(res.errorMessage);
          this._errorHandler.handleResponseError(res);
        }

      }, (error) => {
        this._errorHandler.handleHttpError(error as HttpErrorResponse);
      });
    }


    public forgetPassword(){

    }


    VerfiyGoogleUser(token: string) {
      this._spinner.show();
      this._apiCall.PostCallWithoutToken(null, `UserAutentication/ContinueWithGoogle?idToken=${token}`).subscribe((response) => {
        if (response.responseCode == 200) {
          this.onLoginSucces(response);
        }else{
          this.onLoginFailure(response)
        }
      },(error) =>{
        this._errorHandler.handleHttpError(error as HttpErrorResponse);
      })
  
  
    }



    public ContinueWithGoogle(){
      const clientId = '57908406230-5l08r4mdk26ghr1dj9p6p025q3nb9b2j.apps.googleusercontent.com';
      const redirectUri = 'http://localhost:4200/authentication/';
      const responseType = 'id_token';
      const scope = 'openid email profile';
      const nonce = this.generateNonce();
  
      const googleOAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth`
        + `?client_id=${clientId}`
        + `&redirect_uri=${encodeURIComponent(redirectUri)}`
        + `&response_type=${responseType}`
        + `&scope=${encodeURIComponent(scope)}`
        + `&nonce=${nonce} `
        + `&prompt=select_account`;
  
      window.location.href = googleOAuthUrl;
    }
  
    generateNonce() {
      return Math.random().toString(36).substring(2);
    }



}


