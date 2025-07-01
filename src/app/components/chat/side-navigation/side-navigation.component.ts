import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../shared/services/auth.service';
import { Router } from '@angular/router';
import { NavItem, defaultMainNavItems, defaultAccountNavItems, randomChatNav } from '../../../shared/interface/sideNavigation';
import { UserService } from '../../../shared/services/user/user.service';
import { UserRole } from '../../../shared/enums/user';

@Component({
  selector: 'app-side-navigation',
  imports: [],
  templateUrl: './side-navigation.component.html',
  styleUrl: './side-navigation.component.scss'
})
export class SideNavigationComponent implements OnInit {

  public mainNav: NavItem[] = defaultMainNavItems;
  public accountNav: NavItem[] = defaultAccountNavItems(() => this.logOut());


  private readonly _auth: AuthService = inject(AuthService);
  private readonly router: Router = inject(Router);
  private readonly userService: UserService = inject(UserService);


  ngOnInit(): void {
    this.userService.getRole().subscribe((role: UserRole) => {
      if (role == UserRole.DEFAULT) {
        this.mainNav = randomChatNav;
        this.accountNav = [];
      }else{
        this.mainNav = defaultMainNavItems;
      }
    })
  }
  logOut(): void {
    this._auth.logout();
    this.router.navigate(["/authentication"]);
  }

}
