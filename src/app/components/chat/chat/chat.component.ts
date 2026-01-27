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
import { ThemeToggleComponent } from '../../../shared/components/theme-toggle/theme-toggle.component';
import { Router } from '@angular/router';


@Component({
  selector: 'app-chat',
  imports: [
    FormsModule,
    CommonModule,
    ThemeToggleComponent
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements OnInit, OnDestroy {

  userId: number = 0;
  message: string = '';
  messages: any[] = [];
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


  constructor(private router: Router) { }


  navigateTo(path: string): void {
    this.router.navigate([path]);
  }


  ngOnInit(): void {
    this._userService.getRole().subscribe((role) => {
      this.userRole = role;
    });
    this._chatHub.randomChatSubject.getPartnerTypingStatus().subscribe((status: boolean) => {
      this.isPartnerTyping = status;
      this.scrollToBottom();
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
    debugger
    if ((this.message && this.message.trim() != "") || this.selectedImageBase64 != null) {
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

  showUploadDropdown = false;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  toggleDropdown() {
    this.showUploadDropdown = !this.showUploadDropdown;
  }

  selectFromGallery() {
    this.fileInput.nativeElement.click();
    this.showUploadDropdown = false;
  }

  selectedImageBase64: string | null = null;

  onImageSelect(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.selectedImageBase64 = reader.result as string;
    };
    reader.readAsDataURL(file);
    // setTimeout(()=>{
    //   this.sendMessage();
    // },500);
  }

  clearImage() {
    this.selectedImageBase64 = null;
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }




  sendRandomMessage() {
    this._chatHub.sendMessage(this.message ?? null, this.selectedImageBase64);
    const msg: any = {
      userId: 0,
      message: this.message,
      timestamp: this.timestamp,
      messageType: this.selectedImageBase64 != null ? 'image' : 'text',
      imageBase64: this.selectedImageBase64
    }
    this.messages.push(msg);
    this.message = '';
    this.selectedImageBase64 = null;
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
        const msg: any = {
          userId: 1,
          message: message.message,
          timestamp: message.timestamp,
          messageType: message.messageType,
          imageBase64: message.imageBase64
          // isSeen : true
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
    this.onRandomDestroy();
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
