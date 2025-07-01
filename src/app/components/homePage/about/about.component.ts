import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

  aboutItems = [
    {
      title: 'Real-Time Messaging',
      description: 'Instant messages that sync quickly across all your devices.'
    },
    {
      title: '24/7 Support & Help',
      description: 'Always here to help with any issues or questions you have.'
    },
    {
      title: 'Bug Fixes & Updates',
      description: 'Regular improvements to keep your chat experience smooth.'
    },
    {
      title: 'Ongoing Updates',
      description: 'We improve features often based on your helpful feedback.'
    }
  ];

}
