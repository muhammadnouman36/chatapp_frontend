import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [
    CommonModule
  ],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      title: 'Real-Time Messaging',
      description: 'Enjoy fast, responsive random chat with strangers or friends — messages are instantly delivered and synced across all devices.',
      iconClass: 'first-service'
    },
    {
      title: 'Media & File Sharing',
      description: 'Send photos, videos, voice notes, and documents in your chat — making conversations more fun and expressive.',
      iconClass: 'second-service'
    },
    {
      title: 'Group Chats Made Easy',
      description: 'Create and manage group chats with ease. Talk with multiple people in a secure and interactive space.',
      iconClass: 'third-service'
    },
    {
      title: 'Secure & Private',
      description: 'Blabster uses encryption to protect your chat data — ensuring a completely anonymous and private experience.',
      iconClass: 'fourth-service'
    }
  ];

}
