import { Component } from '@angular/core';
import { ButtonComponent } from '../../../shared/components/buttons/button/button.component';
import { button } from '../../../shared/class/buttons.classes';

@Component({
  selector: 'app-banner',
  imports: [
    ButtonComponent
  ],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.scss'
})
export class BannerComponent {

  public radomChatButtonDetails: button = new button({
    buttonText: 'Random Chat',
    routerLink: 'random-chat',
    buttonIcon : 'fa-regular fa-comments'
  })
}
