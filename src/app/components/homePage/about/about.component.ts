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
      title: 'Anonymous Random Chat',
      description: 'Chat instantly with strangers around the world — no login or signup needed.'
    },
    {
      title: 'Real-Time Messaging',
      description: 'Fast, responsive chat experience across all your devices without delays.'
    },
    {
      title: '24/7 Support & Moderation',
      description: 'Our team ensures safe, clean, and spam-free chat for everyone.'
    },
    {
      title: 'Regular Updates & Features',
      description: 'We roll out new features often to improve your chatting experience.'
    }
  ];


}
