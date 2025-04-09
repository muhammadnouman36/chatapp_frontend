import { Component } from '@angular/core';
import { SideNavigationComponent } from '../side-navigation/side-navigation.component';
import { ChatsComponent } from '../chats/chats.component';
import { ChatComponent } from '../chat/chat.component';

@Component({
  selector: 'app-chat-preview',
  imports: [
    SideNavigationComponent,
    ChatsComponent,
    ChatComponent
  ],
  templateUrl: './chat-preview.component.html',
  styleUrl: './chat-preview.component.scss'
})
export class ChatPreviewComponent {

}
