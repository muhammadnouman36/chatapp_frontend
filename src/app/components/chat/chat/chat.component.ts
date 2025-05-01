import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChatHubService } from '../../../shared/services/chats/chat-hub.service';
import { AuthService } from '../../../shared/services/auth.service';
import { ChatViewControlService } from '../../../shared/services/chats/chat-view-control.service';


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
  // ngOnInit(): void {
  // this.getOppenetMessages();
  // this.getMyMessages()
  // }





  // oppnentMessage: any[] = [];
  // getOppenetMessages() {
  // this.dummyData.Get('oppnentMessage').subscribe((output) => {
  //   this.oppnentMessage = output;
  //   console.log(this.oppnentMessage)
  // })
  // }
  // newMessageContent = '';
  // myMessage: any[] = [];
  // getMyMessages() {
  // this.dummyData.Get('messages').subscribe((output) => {
  //   this.myMessage = output;
  //   console.log(this.myMessage)
  // })
  // }
  // sendMessage(): void {
  // if (this.newMessageContent.trim()) {
  //   const payload:any = {
  //     sender: 'user',
  //     content: this.newMessageContent,
  //     // timestamp: new Date().toISOString()
  //   };

  //   this.dummyData.post(payload,'messages').subscribe(message => {
  //     this.myMessage.push(message);
  //     this.newMessageContent = '';
  //   });
  // }
  // }


  userId: any;  // User ID of the sender (can be fetched from authentication)
  message: string = '';
  messages: { userId: number, userName: string, message: string, timestamp: string }[] = [];
  userDetails: any;

  private readonly _auth: AuthService = inject(AuthService);
    private readonly _chatViewCOntrol: ChatViewControlService = inject(ChatViewControlService);
  

  constructor(private _chatHUb: ChatHubService) {
    debugger
    const token = this._auth.getToken();
    if (token) {
      this.userDetails = this._auth.getUserDetails();
      this.userDetails= JSON.parse(this.userDetails);
      this.userId = Number(this._auth.getUserId());
    }
  }

  ngOnInit(): void {


    this._chatHUb.startConnection();
    this._chatHUb.getMessages().subscribe(msg => {
      this.messages.push(msg);
      console.log("get message ",msg)
    });


    // this._chatViewCOntrol.getCurentChat().subscribe((chat)=>{
    //   debugger
    //   this.userDetails = chat;
    // })
  }


  

  // Send a message to the backend (which will be broadcasted to all connected clients)
  sendMessage(): void {
    if (this.userId && this.message) {
      const userName = this._auth.getUserFullName();
      const timestamp = new Date().toISOString();

      this._chatHUb.sendMessage(this.userId, this.message,userName , timestamp);
      this.message = '';  // Clear the input field after sending the message
    }
  }

  


  getImage(img: string, name: any): string {
    if (img?.length > 50)
      return img;
    return this._auth.generateFallbackImage(name);
  }
}
