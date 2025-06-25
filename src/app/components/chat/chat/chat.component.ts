import { Component, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChatHubService } from '../../../shared/services/chats/chat-hub.service';
import { AuthService } from '../../../shared/services/auth.service';
import { ChatViewControlService } from '../../../shared/services/chats/chat-view-control.service';
import { randomUserDeatils } from '../../../shared/class/user.class';
import { message } from '../../../shared/interface/chat.interface';


@Component({
  selector: 'app-chat',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {
  userId: any;
  message: string = '';
  messages: message[] = [];
  timestamp = new Date().toISOString();

  @Input() userDetails: randomUserDeatils = new randomUserDeatils;
  @Input() isRandomChat: boolean = false;

  private readonly _auth: AuthService = inject(AuthService);
  private readonly _chatViewCOntrol: ChatViewControlService = inject(ChatViewControlService);
  private readonly _chatHub: ChatHubService = inject(ChatHubService);


  constructor() {
  }

  ngOnInit(): void {

    if (this.isRandomChat) {
      this.userDetails = new randomUserDeatils;
      this.loadRandomMessages();
    } else {
    }

  }


  chatConnection() {
  }


  sendMessage(): void {
    if (this.message) {
      if (this.isRandomChat) {
        this.sendRandomMessage();
      } else {

      }
    }
  }




  getImage(img: string, name: any): string {
    if (img?.length > 50)
      return img;
    return this._auth.generateFallbackImage(name);
  }



  sendRandomMessage() {
    this._chatHub.sendMessage(this.message);
    const msg: message = {
      userName: "random",
      message: this.message,
      timestamp: this.timestamp
    }
    this.messages.push(msg);
    this.message = '';
  }

 

  loadRandomMessages() {
    this._chatHub.randomMessage.asObservable().subscribe((message) => {
      debugger
      if (message != null) {
        const msg: message = {
          userName: "random",
          message: message,
          timestamp: this.timestamp
        }
        this.messages.push(msg);
      }
    })
  }

}
