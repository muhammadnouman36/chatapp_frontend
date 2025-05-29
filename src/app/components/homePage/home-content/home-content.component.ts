import { Component } from '@angular/core';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { BannerComponent } from '../banner/banner.component';
import { FooterComponent } from '../../../shared/components/footer/footer.component';
import { ServicesComponent } from "../services/services.component";
import { PricingComponent } from "../pricing/pricing.component";
import { ClientsComponent } from '../clients/clients.component';
import { AboutComponent } from '../about/about.component';
import { LoginSignupComponent } from '../../authentication/login-signup/login-signup.component';

@Component({
  selector: 'app-home-content',
  imports: [
    NavbarComponent,
    BannerComponent,
    ServicesComponent,
    AboutComponent,
    ClientsComponent,
    PricingComponent,
    FooterComponent,
    // LoginSignupComponent

],
  templateUrl: './home-content.component.html',
  styleUrl: './home-content.component.scss'
})
export class HomeContentComponent {

}
