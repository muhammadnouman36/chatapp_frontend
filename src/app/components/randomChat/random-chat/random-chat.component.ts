import { AfterViewInit, Component, inject, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SideNavigationComponent } from '../../chat/side-navigation/side-navigation.component';
import { ChatComponent } from '../../chat/chat/chat.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { ChatHubService } from '../../../shared/services/chats/chat-hub.service';
import { ButtonComponent } from '../../../shared/components/buttons/button/button.component';
import { button } from '../../../shared/class/buttons.classes';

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

  public submitButton: button = new button({
    buttonText: 'Submit',
    buttonIcon: 'fa-solid fa-arrow-right'
  });
  public totalUserCounts: any = null;

  private modal: NgbModal = inject(NgbModal);
  private readonly _chatHub: ChatHubService = inject(ChatHubService);


  userName: string = '';
  modalRef!: NgbModalRef;

  constructor(
  ) { }



  ngOnInit(): void {
    this.startChatConnection();
    this.getTotalUserCounts();
  }

  ngOnDestroy(): void {
    this.modal.dismissAll();
  }


  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.userNameModel) {
        this.modalRef = this.modal.open(this.userNameModel, {
          centered: true,
          size: 'md',
          backdrop: 'static',
          keyboard: false
        });
      }
    }, 1000);
  }


  submitUserName() {
    if (this.userName.trim().length >= 3) {
      this.startChatConnection();
      this.modal.dismissAll();
    }
  }



  startChatConnection() {
    this._chatHub.startConnection(this.userName);
  }


  getTotalUserCounts() {
    this._chatHub.totalUserCounts.asObservable().subscribe((stats: any) => {
      if (stats != null)
        this.totalUserCounts = stats
    })
  }




}
