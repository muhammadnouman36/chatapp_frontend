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
      description: 'Send and receive messages instantly with no delay — always in sync on every device.',
      iconClass: 'first-service'
    },
    {
      title: 'Media & File Sharing',
      description: 'Quickly share images, videos, voice notes, and documents with your contacts anytime.',
      iconClass: 'second-service'
    },
    {
      title: 'Group Chats Made Easy',
      description: 'Create groups, chat together, and manage conversations easily with intuitive tools.',
      iconClass: 'third-service'
    },
    {
      title: 'Secure & Private',
      description: 'Your chats are fully encrypted, ensuring your conversations stay safe and confidential.',
      iconClass: 'fourth-service'
    }
  ];

}
