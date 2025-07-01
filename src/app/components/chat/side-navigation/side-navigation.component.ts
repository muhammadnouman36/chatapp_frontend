import { Component, inject } from '@angular/core';
import { AuthService } from '../../../shared/services/auth.service';
import { Router } from '@angular/router';
import { NavItem, defaultMainNavItems, defaultAccountNavItems } from '../../../shared/interface/sideNavigation';

@Component({
  selector: 'app-side-navigation',
  imports: [],
  templateUrl: './side-navigation.component.html',
  styleUrl: './side-navigation.component.scss'
})
export class SideNavigationComponent {

  public mainNav: NavItem[] = defaultMainNavItems;
  public accountNav: NavItem[] = defaultAccountNavItems(() => this.logOut());

  
  private readonly _auth : AuthService = inject(AuthService);
  private readonly router : Router = inject(Router);

  logOut(): void {
    this._auth.logout();
    this.router.navigate(["/authentication"]);
  }

}
