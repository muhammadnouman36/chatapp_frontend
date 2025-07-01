import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserRole } from '../../enums/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private userRole: BehaviorSubject<UserRole> = new BehaviorSubject<UserRole>(UserRole.DEFAULT);

  constructor() { }


  setRole(role: UserRole = UserRole.DEFAULT) {
    this.userRole.next(role);
  }

  getRole(): Observable<UserRole> {
    return this.userRole.asObservable();
  }
  
}
