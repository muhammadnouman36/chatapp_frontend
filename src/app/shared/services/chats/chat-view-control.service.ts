import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatViewControlService {

  private currentChatSubject: BehaviorSubject<any | null> = new BehaviorSubject<any | null>(null);
  // private currentCHat$ = this.currentChatSubject.asObservable();

  constructor() { }


  setCurrentChat(chat: any) {
    this.currentChatSubject.next(chat);
  }

  getCurentChat():Observable<any>{
    return this.currentChatSubject.asObservable();
  }
}
