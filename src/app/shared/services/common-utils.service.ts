import { EventEmitter, inject, Injectable } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonUtilsService {

  
  public buttonClicked = new EventEmitter<void>();
  private readonly _toaster = inject(ToastrService);

  public triggerAfterLogin: EventEmitter<void> = new EventEmitter<void>();
  constructor(private router: Router) { }


  navigateTo(route: string, params?: { [key: string]: any }): void {

    let navigationExtras: NavigationExtras = {};

    if (params) {
      navigationExtras = {
        ...navigationExtras,
        queryParams: params,
      };
    }

    this.router.navigate([route], navigationExtras).then(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      });
    });

    this.router.events.subscribe((event) => {
      // console.log('Router Event:', event);
    });
  }


  scrollToSection(fragment: string) {
    const element = document.getElementById(fragment);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.error(`Element with ID ${fragment} not found.`);
    }
  }


 



  userPersonalData: any
  setUserPersonalDetails(data: any) {
    this.userPersonalData = data;
  }

  getUserPersonalDetails() {
    return this.userPersonalData;
  }

  private hasNavigated: boolean = false;

  setHasNavigated(value: boolean): void {
    this.hasNavigated = value;
  }

  getHasNavigated(): boolean {
    return this.hasNavigated;
  }

  emitAfterLogin() {
    this.triggerAfterLogin.emit();
  }

  private userDetailsUpdated = new BehaviorSubject<boolean>(false);
  private profileImageUpdated = new BehaviorSubject<string>('');
  private socialLinksUpdated = new BehaviorSubject<any>(null);

  userDetailsUpdated$ = this.userDetailsUpdated.asObservable();
  profileImageUpdated$ = this.profileImageUpdated.asObservable();
  socialLinkUpdated$ = this.socialLinksUpdated.asObservable();

  notifyUserDetailsUpdated() {
    this.userDetailsUpdated.next(true);
  }

  updateProfileImage(imageUrl: string) {
    this.profileImageUpdated.next(imageUrl);
  }

  updateSocialLinks(socialLinks: any) {
    this.socialLinksUpdated.next(socialLinks);
  }

  

  getFallBackImage(img: any): string {
    return img && img.length >= 30 
      ? img 
      : "assets/images/others/no-image-found.jpg"
  }
}
