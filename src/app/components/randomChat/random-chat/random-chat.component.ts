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

@Component({
  selector: 'app-random-chat',
  imports: [
    SideNavigationComponent,
    ChatComponent,
    FormsModule,
    ButtonComponent
  ],
  templateUrl: './random-chat.component.html',
  styleUrl: './random-chat.component.scss'
})
export class RandomChatComponent implements OnInit, AfterViewInit, OnDestroy {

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


}
