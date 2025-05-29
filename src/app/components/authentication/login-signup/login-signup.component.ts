import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiCallService } from '../../../shared/services/api-call.service';
import { AuthService } from '../../../shared/services/auth.service';
import { ErrorHandlingService } from '../../../shared/services/error-handling.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiResponse } from '../../../shared/interface/api';
import { SignInPayload, SignUpPayload } from '../../../shared/interface/authentication/authentication';
import { LoginSignUpService } from '../../../shared/services/authentication/login-sign-up.service';

@Component({
  selector: 'app-login-signup',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxSpinnerModule
  ],
  templateUrl: './login-signup.component.html',
  styleUrl: './login-signup.component.scss'
})
export class LoginSignupComponent implements OnInit {


  isSignIn: boolean = true;
  inputType: string = "password";
  signUpPassword: string = "password";
  signUpConfirmPassword: string = "password";
  isLoading: boolean = false;
  isForgetPage: boolean = false;



  //formgroups
  sign_in_form: FormGroup;
  sign_up_form: FormGroup;
  forget_form: FormGroup;


  private readonly _apiService: ApiCallService = inject(ApiCallService);
  private readonly _authService: AuthService = inject(AuthService);
  private readonly _toaster: ToastrService = inject(ToastrService);
  private readonly _spinner: NgxSpinnerService = inject(NgxSpinnerService)
  private readonly errorHandlerService: ErrorHandlingService = inject(ErrorHandlingService);
  private readonly authenticationService: LoginSignUpService = inject(LoginSignUpService);
  private readonly _activaredRoute: ActivatedRoute = inject(ActivatedRoute);

 

  constructor(private fb: FormBuilder) {


    this._activaredRoute.fragment.subscribe(fragment => {
      if (fragment) {
        const params = new URLSearchParams(fragment);
        const accessToken = params.get('id_token');
        if (accessToken) {
          this.authenticationService.VerfiyGoogleUser(accessToken)
        }
      }
    });


    //signInform FormGroup
    this.sign_in_form = this.fb.group({
      sign_in_email: ['', Validators.required],
      sign_in_password: ['', Validators.required],
      rememberMe: [false]
    });


    //signup Form FormGroup
    this.sign_up_form = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      user_name: ['', Validators.required],
      sign_up_email: ['', [
        Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
      ]],
      sign_up_password: ['', [Validators.required, this.passwordValidator.bind(this)]],
      confirm_password: ['', Validators.required],
    });

    //forget Password FormGroup
    this.forget_form = this.fb.group({
      forget_email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
    })

  }




  ngOnInit(): void {
    setTimeout(() => {
      this.isSignIn = true;
    }, 200);
    this.rememberMeInSignInForm();
  }


  rememberMeInSignInForm() {
    const savedCredentials = this._authService.getSavedCredentials();
    if (savedCredentials) {
      this.sign_in_form.patchValue({
        sign_in_email: savedCredentials.email,
        sign_in_password: savedCredentials.password,
        rememberMe: true
      });
    }
  }



  signInUser() {
    if (this.sign_in_form.invalid) {
      this.sign_in_form.markAllAsTouched();
      const errorMessage = this.SignIn_getFirstError();
      if (errorMessage) {
        this._toaster.error(errorMessage);
        return;
      }
    }
    else {
      const signInPayload: SignInPayload = {
        mail: this.sign_in_form.get('sign_in_email')?.value,
        password: this.sign_in_form.get('sign_in_password')?.value
      };
      const isRemeber = this.sign_in_form.get('rememberMe')?.value;
      this.authenticationService.SignInUser(signInPayload, isRemeber);
    };

  };

  private SignIn_getFirstError(): string {
    for (const key of Object.keys(this.sign_in_form.controls)) {
      const control = this.sign_in_form.get(key);
      if (control && control.invalid) {
        if (this.SignIn_getFriendlyFieldName(key) != "") {
          return `${this.SignIn_getFriendlyFieldName(key)} is invalid.`;
        } else {
          return "";
        }
      }
    }

    return "";
  }

  private SignIn_getFriendlyFieldName(field: string): string {
    const fieldNames: { [key: string]: string } = {
      sign_in_email: "Email",
      sign_in_password: "Password",
    };

    return fieldNames[field] || "";
  }






  //signup user apicall
  signUpUser() {

    if (this.sign_up_form.invalid) {
      this.sign_up_form.markAllAsTouched();
      const errorMessage = this.SignUp_getFirstError();
      if (errorMessage) {
        this._toaster.error(errorMessage);
        return;
      }
    }
    else {
      const signUpPayload: SignUpPayload = {
        firstName: this.sign_up_form.get('first_name')?.value,
        lastName: this.sign_up_form.get('last_name')?.value,
        username: this.sign_up_form.get('user_name')?.value,
        email: this.sign_up_form.get('sign_up_email')?.value,
        password: this.sign_up_form.get('sign_up_password')?.value
      };

      // this.authenticationService.SignUpUser(signUpPayload);
      this._spinner.show();
      this._apiService.PostCallWithoutToken(signUpPayload, 'UserAutentication/create-user').subscribe((res) => {
        if (res.responseCode == 200) {
          this._toaster.success(res.responseMessage);
          this._spinner.hide();
          this.isSignIn = true;
        } else {
          this._toaster.error(res.errorMessage);
          this.errorHandlerService.handleResponseError(res);
          this._spinner.hide();
        }

      }, (error) => {
        this.errorHandlerService.handleHttpError(error as HttpErrorResponse);
        this._spinner.hide();
      });
    };
  }

  private SignUp_getFirstError(): string {
    for (const key of Object.keys(this.sign_up_form.controls)) {
      const control = this.sign_up_form.get(key);
      if (control && control.invalid) {
        if (this.SignUp_getFriendlyFieldName(key) != "") {
          return `${this.SignUp_getFriendlyFieldName(key)} is invalid.`;
        } else {
          return "";
        }
      }
    }

    return "";
  }

  private SignUp_getFriendlyFieldName(field: string): string {
    const fieldNames: { [key: string]: string } = {
      first_name: "First Name",
      last_name: "Last Name",
      user_name: "User Name",
      sign_up_email: "Email",
      sign_up_password: "Password",
      confirm_password: "Confirm Password"

    };

    return fieldNames[field] || "";
  }

  //forget password api call
  forgetPassword() {
    if (this.forget_form.invalid) {
      this._toaster.error("Invalid Form");
    } else {
      this._spinner.show();
      const Email = this.forget_form.get('forget_email')?.value;
      this._apiService.PostCallWithoutToken(null, `UserAutentication/ForgetUserPassword?Email=${Email}`).subscribe((res: ApiResponse) => {
        if (res.responseCode == 200) {
          this._toaster.success(res.responseMessage);
          this._spinner.hide();
          this.isSignIn = true;
          this.isForgetPage = false;
        } else {
          this._toaster.error(res.errorMessage);
          this._spinner.hide();
        }
      }, (error) => {
        this.errorHandlerService.handleHttpError(error as HttpErrorResponse);
        this._spinner.hide();
      });
    }
  }


  openForgetPage() {
    this.isSignIn = true;
    this.isForgetPage = true;
    this.forget_form.reset()
  }



  //show and hide password logic
  showAndHidePassword(fieldName: string) {
    if (fieldName === "password") {
      this.inputType = this.inputType === 'password' ? 'text' : 'password';
    }
    if (fieldName === "signUpPassword") {
      this.signUpPassword = this.signUpPassword === 'password' ? 'text' : 'password';
    }
    if (fieldName === "signUpConfirmPassword") {
      this.signUpConfirmPassword = this.signUpConfirmPassword === 'password' ? 'text' : 'password';
    }
  }

  //strong password validation logic
  passRequire: boolean = false;
  passMinlength: boolean = false;
  passUpperCase: boolean = false;
  passLowerCase: boolean = false;
  passNumber: boolean = false;
  passSpecialChar: boolean = false;
  passwordValidator(control: FormControl): { [key: string]: boolean } | null {
    this.passRequire = false;
    this.passMinlength = false;
    this.passUpperCase = false;
    this.passLowerCase = false;
    this.passNumber = false;
    this.passSpecialChar = false;
    const value: string = control.value;
    if (value?.length >= 8) {
      this.passMinlength = true;
    }

    if (/[A-Z]/.test(value)) {
      this.passUpperCase = true;
    }

    if (/[a-z]/.test(value)) {
      this.passLowerCase = true;
    }

    if (/\d/.test(value)) {
      this.passNumber = true;
    }

    if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      this.passSpecialChar = true;
    }

    return null;
  }


  //pasword match logic
  passwordsMatching = false;
  isConfirmPasswordDirty = false;
  checkPasswords(pw: string, cpw: string) {
    this.isConfirmPasswordDirty = true;
    if (pw == cpw) {
      this.passwordsMatching = true;
    } else {
      this.passwordsMatching = false;
    }
  }



  toggle(): void {
    this.isForgetPage = false;
    this.isSignIn = !this.isSignIn;
    this.sign_in_form.reset();
    this.sign_up_form.reset();
  }

  continueWithGoogle() {
    this.authenticationService.ContinueWithGoogle();
  }


}
