import { Component, ElementRef, inject, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChatHubService } from '../../../shared/services/chats/chat-hub.service';
import { AuthService } from '../../../shared/services/auth.service';
import { ChatViewControlService } from '../../../shared/services/chats/chat-view-control.service';
import { randomUserDeatils } from '../../../shared/class/user.class';
import { message } from '../../../shared/interface/chat.interface';
import { UserService } from '../../../shared/services/user/user.service';
import { UserRole } from '../../../shared/enums/user';
import { randomChatSubject } from '../../../shared/class/chat.classe';


@Component({
  selector: 'app-chat',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements OnInit, OnDestroy {

  userId: number = 0;
  message: string = '';
  messages: message[] = [];
  timestamp = new Date().toISOString();
  isPartnerTyping: boolean = false;
  userRole: string = UserRole.DEFAULT;
  randomTexts = [
    {
      txt: 'Hi'
    },
    {
      txt: 'Hello'
    },
    {
      txt: 'How are you?'
    },
    {
      txt: "What's up?"
    },
  ];

  @Input() userDetails: randomUserDeatils = new randomUserDeatils;

  @ViewChild('chatContainer') private chatContainer!: ElementRef;



  private readonly _auth: AuthService = inject(AuthService);
  // private readonly _chatViewCOntrol: ChatViewControlService = inject(ChatViewControlService);
  private readonly _chatHub: ChatHubService = inject(ChatHubService);
  private readonly _userService: UserService = inject(UserService);


  constructor() {
  }


  ngOnInit(): void {
    this._userService.getRole().subscribe((role) => {
      this.userRole = role;
    });
    this._chatHub.randomChatSubject.getPartnerTypingStatus().subscribe((status: boolean) => {
      console.log("typing Status",this.isPartnerTyping);
      this.isPartnerTyping = status;
    })

    // window.addEventListener('resize', () => {
    //   const appEl = document.getElementById('mainContainer');
    //   if (appEl) {
    //     appEl.style.height = `${window.innerHeight}px`;
    //   }
    // });


    if (this.userRole == UserRole.DEFAULT) {
      this.userDetails = new randomUserDeatils;
      this.loadRandomMessages();
      // this.loadRandomPartnerName();
      this.userId = 0;
    } else {
      const id = this._auth.getUserId();
      if (id) {
        this.userId = id
      }
    }

  }

  ngOnDestroy(): void {
    if (this.userRole == UserRole.DEFAULT) {
      this.onRandomDestroy();
    }
  }



  sendMessage(): void {
    if (this.message) {
      if (this.userRole == UserRole.DEFAULT) {
        this.sendRandomMessage();
      } else {

      }
    }
  }

  autoSendMessage(msg: string) {
    this.message = msg;
    this.sendMessage();
  }




  getImage(img: string, name: any): string {
    if (img?.length > 50)
      return img;
    return this._auth.generateFallbackImage(name);
  }



  sendRandomMessage() {
    this._chatHub.sendMessage(this.message);
    const msg: message = {
      userId: 0,
      message: this.message,
      timestamp: this.timestamp
    }
    this.messages.push(msg);
    this.message = '';
    this.scrollToBottom();
  }



  loadRandomMessages() {
    // this._chatHub.randomMessage.asObservable().subscribe((message) => {
    //   if (message != null) {
    //     const msg: message = {
    //       userId: 1,
    //       message: message,
    //       timestamp: this.timestamp
    //     }
    //     this.messages.push(msg);
    //   }
    //   this.scrollToBottom();
    // })

    this._chatHub.randomChatSubject.getRandomMessage().subscribe((message) => {
      if (message != null) {
        const msg: message = {
          userId: 1,
          message: message,
          timestamp: this.timestamp
        }
        this.messages.push(msg);
        this.playMessageSound();
      }
      this.scrollToBottom();
    })
  }


  loadRandomPartnerName() {
    this._chatHub.randomChatSubject.getRandomPartnerName().subscribe((name: string) => {
      this.userDetails.firstName = "";
      if (name != '')
        this.userDetails.lastName = `User(${name})`;
    })
  }

  onRandomDestroy() {
    this.messages = [];
  }


  scrollToBottom(): void {
    try {
      debugger
      setTimeout(() => {
        if (this.chatContainer) {
          this.chatContainer.nativeElement.scroll({
            top: this.chatContainer.nativeElement.scrollHeight,
            behavior: 'smooth'
          });
        }
      }, 100)
    } catch (err) {
      console.error('Scroll failed:', err);
    }
  }

  skipPartner() {
    this._chatHub.skipPartner();
  }

  private playMessageSound(): void {
    const audio = new Audio('sounds/notification.wav');
    audio.load();
    audio.play().catch((e) => {
      console.warn('Auto-play prevented:', e);
    });
  }



  private typingTimeout: any;

  onTyping() {
    this._chatHub.onTyping();
    clearTimeout(this.typingTimeout);
    this.typingTimeout = setTimeout(() => {
      this._chatHub.onStopTyping();
    }, 1000);
  }

  onStopTyping() {
    // clearTimeout(this.typingTimeout);
    // this.typingTimeout = setTimeout(() => {
    //   this._chatHub.randomChatSubject.setTypingStatus(false);
    // }, 1000);
  }

}
