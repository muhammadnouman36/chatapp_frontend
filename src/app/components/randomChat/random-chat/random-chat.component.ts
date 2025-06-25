import { AfterViewInit, Component, inject, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SideNavigationComponent } from '../../chat/side-navigation/side-navigation.component';
import { ChatComponent } from '../../chat/chat/chat.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { ChatHubService } from '../../../shared/services/chats/chat-hub.service';

@Component({
  selector: 'app-random-chat',
  imports: [
    SideNavigationComponent,
    ChatComponent,
    FormsModule
  ],
  templateUrl: './random-chat.component.html',
  styleUrl: './random-chat.component.scss'
})
export class RandomChatComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('userNameModal') userNameModel!: TemplateRef<any>;

  private modal: NgbModal = inject(NgbModal);
  private readonly _chatHub : ChatHubService = inject(ChatHubService);


  userName: string = '';
  modalRef!: NgbModalRef;

  constructor(
  ) { }



  ngOnInit(): void {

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


 

}
