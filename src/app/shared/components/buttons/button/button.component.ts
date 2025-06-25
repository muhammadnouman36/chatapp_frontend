import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { button } from '../../../class/buttons.classes';

@Component({
  selector: 'app-button',
  imports: [
    RouterLink
  ],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {

  @Input() buttonDetails : button = new button;
  @Input() isDisabled : boolean = false;

}
