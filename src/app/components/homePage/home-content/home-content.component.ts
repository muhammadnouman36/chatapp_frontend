import { Component, inject, OnInit } from '@angular/core';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { BannerComponent } from '../banner/banner.component';
import { FooterComponent } from '../../../shared/components/footer/footer.component';
import { ServicesComponent } from "../services/services.component";
import { PricingComponent } from "../pricing/pricing.component";
import { ClientsComponent } from '../clients/clients.component';
import { AboutComponent } from '../about/about.component';
import { LoginSignupComponent } from '../../authentication/login-signup/login-signup.component';
import { MetaService } from '../../../shared/services/meta.service';

@Component({
  selector: 'app-home-content',
  imports: [
    NavbarComponent,
    BannerComponent,
    ServicesComponent,
    AboutComponent,
    ClientsComponent,
    // PricingComponent,
    FooterComponent,
  ],
  templateUrl: './home-content.component.html',
  styleUrl: './home-content.component.scss'
})
export class HomeContentComponent implements OnInit {

  private readonly metaService: MetaService = inject(MetaService);



  ngOnInit(): void {
    this.metaService.updateMetaTags([
      {
        name: 'description',
        content: 'Blabster is a free random chat platform where you can instantly connect with strangers and make new friends. Chat anonymously, anytime, anywhere.'
      },
      {
        name: 'keywords',
        content: 'random chat, chat with strangers, anonymous chat, online chatting, free chat app, Blabster chat, meet new people'
      },
      {
        name: 'author',
        content: 'Blabster Team'
      },
      {
        name: 'robots',
        content: 'index, follow'
      }
    ]);

    this.metaService.setCanonicalURL();
    this.metaService.initializeMetaData();
  }


}
