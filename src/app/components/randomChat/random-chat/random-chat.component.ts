import { AfterViewInit, Component, inject, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SideNavigationComponent } from '../../chat/side-navigation/side-navigation.component';
import { ChatComponent } from '../../chat/chat/chat.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { ChatHubService } from '../../../shared/services/chats/chat-hub.service';
import { ButtonComponent } from '../../../shared/components/buttons/button/button.component';
import { button } from '../../../shared/class/buttons.classes';
import { Router } from '@angular/router';
import { MetaService } from '../../../shared/services/meta.service';

// import { Component, OnInit, AfterViewChecked, ViewChild, ElementRef } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ThemeToggleComponent } from '../../../shared/components/theme-toggle/theme-toggle.component';


interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  isOnline?: boolean;
}

interface Message {
  id: string;
  content: string;
  time: string;
  isSent: boolean;
  isRead?: boolean;
  isDelivered?: boolean;
}


@Component({
  selector: 'app-random-chat',
  imports: [
    // SideNavigationComponent,
    ChatComponent,
    FormsModule,
    // ButtonComponent
    // CommonModule, FormsModule,ThemeToggleComponent
  ],
  templateUrl: './random-chat.component.html',
  styleUrl: './random-chat.component.scss'
})

export class RandomChatComponent 
// implements OnInit, AfterViewChecked 
implements OnInit, AfterViewInit, OnDestroy 
{


  @ViewChild('userNameModal') userNameModel!: TemplateRef<any>;
  @ViewChild('noPartnerModal') noPartnerModal!: TemplateRef<any>;

  public submitButton: button = new button({
    buttonText: 'Submit',
    buttonIcon: 'fa-solid fa-arrow-right'
  });

  waitingSeconds: number = 0;
  waitingInterval: any;
  isUserNameExsists: boolean = false;

  public totalUserCounts: any = null;

  private modal: NgbModal = inject(NgbModal);
  private readonly _chatHub: ChatHubService = inject(ChatHubService);
  private readonly metaService: MetaService = inject(MetaService);
  private router: Router = inject(Router);


  userName: string = '';
  modalRef!: NgbModalRef;

  constructor(
  ) { }



  ngOnInit(): void {
    this.ChatSubsriptions();
    this.metaService.updateTitle('Random Chat - Connect with Strangers Instantly');

    this.metaService.updateMetaTags([
      { name: 'description', content: 'Join random chat to meet new people anonymously. Start chatting instantly with strangers around the world on Blabster.' },
      { name: 'keywords', content: 'random chat, chat with strangers, anonymous chat, online chat, blabster chat' },
      { name: 'robots', content: 'index, follow' }
    ]);

    this.metaService.setCanonicalURL('https://blabster.site/random-chat');
  }

  ngOnDestroy(): void {
    this.modal.dismissAll();
    this.userName = '';
  }


  ngAfterViewInit(): void {
    this.openModal(this.userNameModel);
  }


  onUsernameTyping() {
    // this._chatHub.checkUsernameExists(username);
    if (this.userName != "") {
      this._chatHub.checkUsernameBeforeConnect(this.userName)
      .then(exists => {
        debugger
        if (exists) {
          this.isUserNameExsists = true;
          this._chatHub.randomChatSubject.setIsUserNameAlreadyExsists(true);
        } else {
          this.isUserNameExsists = false;
          this._chatHub.randomChatSubject.setIsUserNameAlreadyExsists(true);
        }
      });
    }
  }

  submitUserName() {
    if (this.userName.trim().length >= 3 && !this.isUserNameExsists) {
      this.startChatConnection();
      this.closeModal();
    }
  }



  startChatConnection() {
    this._chatHub.startConnection(this.userName);
  }


  getTotalUserCounts() {
    this._chatHub.randomChatSubject.gettotalUsersCounts().subscribe((stats: any) => {
      if (stats != null)
        this.totalUserCounts = stats
    })
  }

  getIsPartnerAvaliable() {
    this._chatHub.randomChatSubject.getisPartnerAvaliable().subscribe((res: boolean | null) => {
      if (res != null && !res) {
        this.openModal(this.noPartnerModal);
        this.waitingSeconds = 0;
        this.startWaitingTimer();
      } else {
        this.stopWaitingTimer();
        this.closeModal();
      }
    })
  }

  



  ChatSubsriptions() {
    this.getTotalUserCounts();
    this.getIsPartnerAvaliable();
    // this.getIsUserNameAlreadyEsists();
  }



  openModal(malRefrence: any) {
    setTimeout(() => {
      if (malRefrence) {
        this.modalRef = this.modal.open(malRefrence, {
          centered: true,
          size: 'md',
          backdrop: 'static',
          keyboard: false
        });
      }
    }, 100);
  }


  closeModal() {
    this.modal.dismissAll();
  }

  cancelWaiting(): void {
    this.stopWaitingTimer();
    this.router.navigate([''])
  }

  private startWaitingTimer(): void {
    this.waitingInterval = setInterval(() => {
      this.waitingSeconds++;
    }, 1000);
  }

  private stopWaitingTimer(): void {
    if (this.waitingInterval) {
      clearInterval(this.waitingInterval);
      this.waitingInterval = null;
    }
  }

  get formattedWaitingTime(): string {
    const minutes = Math.floor(this.waitingSeconds / 60);
    const seconds = this.waitingSeconds % 60;
    return `${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  private pad(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }


  // @ViewChild('messagesEnd') private messagesEnd!: ElementRef;

  // // State variables
  // activeConversation: string | null = null;
  // searchQuery: string = '';
  // messageInput: string = '';
  // isTyping: boolean = false;
  // private shouldScroll: boolean = false;

  // // Mock data for conversations
  // conversations: Conversation[] = [
  //   {
  //     id: '1',
  //     name: 'Sarah Johnson',
  //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  //     lastMessage: 'That sounds great! Let me know when you\'re free 😊',
  //     time: '2m',
  //     unreadCount: 3,
  //     isOnline: true,
  //   },
  //   {
  //     id: '2',
  //     name: 'Alex Chen',
  //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  //     lastMessage: 'The project is coming along nicely',
  //     time: '15m',
  //     isOnline: true,
  //   },
  //   {
  //     id: '3',
  //     name: 'Emily Davis',
  //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  //     lastMessage: 'Thanks for your help yesterday!',
  //     time: '1h',
  //     unreadCount: 1,
  //     isOnline: false,
  //   },
  //   {
  //     id: '4',
  //     name: 'Michael Brown',
  //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  //     lastMessage: 'See you at the meeting tomorrow',
  //     time: '3h',
  //     isOnline: false,
  //   },
  //   {
  //     id: '5',
  //     name: 'Design Team',
  //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Design',
  //     lastMessage: 'New mockups are ready for review',
  //     time: '5h',
  //     unreadCount: 5,
  //     isOnline: true,
  //   },
  //   {
  //     id: '6',
  //     name: 'Jessica Miller',
  //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica',
  //     lastMessage: 'Happy birthday! 🎉',
  //     time: '1d',
  //     isOnline: false,
  //   },
  //   {
  //     id: '7',
  //     name: 'David Wilson',
  //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  //     lastMessage: 'Can you send me the files?',
  //     time: '2d',
  //     isOnline: false,
  //   },
  // ];

  // // Mock messages for each conversation
  // messages: Record<string, Message[]> = {
  //   '1': [
  //     { id: 'm1', content: 'Hey Sarah! How are you doing?', time: '10:30 AM', isSent: true, isRead: true },
  //     { id: 'm2', content: 'I\'m doing great, thanks for asking! 😊', time: '10:32 AM', isSent: false },
  //     { id: 'm3', content: 'Are you free this weekend for coffee?', time: '10:33 AM', isSent: true, isRead: true },
  //     { id: 'm4', content: 'That sounds great! Let me know when you\'re free 😊', time: '10:35 AM', isSent: false },
  //   ],
  //   '2': [
  //     { id: 'm1', content: 'Hey Alex, how\'s the project going?', time: '9:00 AM', isSent: true, isRead: true },
  //     { id: 'm2', content: 'Pretty good! We\'re making solid progress.', time: '9:15 AM', isSent: false },
  //     { id: 'm3', content: 'The new features are almost ready for testing', time: '9:16 AM', isSent: false },
  //     { id: 'm4', content: 'That\'s awesome! Can\'t wait to see it', time: '9:20 AM', isSent: true, isDelivered: true },
  //     { id: 'm5', content: 'The project is coming along nicely', time: '9:45 AM', isSent: false },
  //   ],
  //   '3': [
  //     { id: 'm1', content: 'Thanks for helping me with the presentation!', time: 'Yesterday', isSent: false },
  //     { id: 'm2', content: 'No problem at all! Happy to help 👍', time: 'Yesterday', isSent: true, isRead: true },
  //     { id: 'm3', content: 'Thanks for your help yesterday!', time: '8:00 AM', isSent: false },
  //   ],
  // };

  // ngOnInit(): void {
  //   // Component initialization
  // }

  // ngAfterViewChecked(): void {
  //   if (this.shouldScroll) {
  //     this.scrollToBottom();
  //     this.shouldScroll = false;
  //   }
  // }

  // // Computed property for active contact
  // get activeContact(): Conversation | undefined {
  //   return this.conversations.find(conv => conv.id === this.activeConversation);
  // }

  // // Computed property for current messages
  // get currentMessages(): Message[] {
  //   return this.activeConversation ? (this.messages[this.activeConversation] || []) : [];
  // }

  // // Computed property for filtered conversations
  // get filteredConversations(): Conversation[] {
  //   return this.conversations.filter(conv =>
  //     conv.name.toLowerCase().includes(this.searchQuery.toLowerCase())
  //   );
  // }

  // // Select a conversation
  // selectConversation(id: string): void {
  //   this.activeConversation = id;
  //   this.shouldScroll = true;
  // }

  // // Handle back button (mobile)
  // handleBack(): void {
  //   this.activeConversation = null;
  // }

  // // Send a message
  // sendMessage(): void {
  //   if (!this.messageInput.trim() || !this.activeConversation) return;

  //   const newMessage: Message = {
  //     id: `m${Date.now()}`,
  //     content: this.messageInput,
  //     time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  //     isSent: true,
  //     isDelivered: false,
  //   };

  //   if (!this.messages[this.activeConversation]) {
  //     this.messages[this.activeConversation] = [];
  //   }

  //   this.messages[this.activeConversation].push(newMessage);
  //   this.messageInput = '';
  //   this.shouldScroll = true;

  //   // Simulate typing and response
  //   this.isTyping = true;
  //   setTimeout(() => {
  //     this.isTyping = false;
  //     const responseMessage: Message = {
  //       id: `m${Date.now() + 1}`,
  //       content: 'Thanks for your message! I\'ll get back to you soon 😊',
  //       time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  //       isSent: false,
  //     };
  //     if (this.activeConversation) {
  //       this.messages[this.activeConversation].push(responseMessage);
  //       this.shouldScroll = true;
  //     }
  //   }, 2000);
  // }

  // // Handle Enter key press
  // handleKeyPress(event: KeyboardEvent): void {
  //   if (event.key === 'Enter' && !event.shiftKey) {
  //     event.preventDefault();
  //     this.sendMessage();
  //   }
  // }

  // // Scroll to bottom of messages
  // private scrollToBottom(): void {
  //   try {
  //     this.messagesEnd.nativeElement.scrollIntoView({ behavior: 'smooth' });
  //   } catch (err) {
  //     console.error('Scroll error:', err);
  //   }
  // }
}


