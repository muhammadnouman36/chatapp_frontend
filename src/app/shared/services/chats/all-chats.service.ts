import { Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiCallService } from '../api-call.service';
import { ErrorHandlingService } from '../error-handling.service';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiResponse } from '../../interface/api';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AllChatsService {

  constructor(
     private readonly _apiCall: ApiCallService,
        private readonly _spinner: NgxSpinnerService,
        private readonly _toaster : ToastrService,
        private readonly _errorHandler : ErrorHandlingService
  ) { }



  private AllChatsSubjectData = new BehaviorSubject<any>([]);
  public allCHats$ = this.AllChatsSubjectData.asObservable();

  private AllChats() : any{
    this._spinner.show();
    this._apiCall.GetCallWithToken('ChatConroller/Get-all-users')
    .subscribe((response: ApiResponse) =>
      {
      if (response.responseCode == 200) {
       this._toaster.success(response.responseMessage);
       this._spinner.hide();
       this.AllChatsSubjectData.next(response.data);
      } else {
        this._toaster.error(response.responseMessage);
        this._spinner.hide();
        this._errorHandler.handleResponseError(response)
      }
    }, (error) => {
      // this._errorHandler.handleHttpError(error as HttpErrorResponse);
    });
  }


  public GetAllChats():Observable<any>{
    if(this.AllChatsSubjectData.value.length > 0){
      return this.allCHats$;
    }
    this.AllChats();
    return this.allCHats$;
  }
}
