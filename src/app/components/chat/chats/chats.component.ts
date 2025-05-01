import { Component, inject, OnInit } from '@angular/core';
import { ChatsSearchComponent } from '../chats-search/chats-search.component';
import { AllChatsService } from '../../../shared/services/chats/all-chats.service';
import { AuthService } from '../../../shared/services/auth.service';
import { ChatViewControlService } from '../../../shared/services/chats/chat-view-control.service';

@Component({
  selector: 'app-chats',
  imports: [
    ChatsSearchComponent
  ],
  templateUrl: './chats.component.html',
  styleUrl: './chats.component.scss'
})
export class ChatsComponent implements OnInit {


  private readonly _allChatsService: AllChatsService = inject(AllChatsService);
  private readonly _auth: AuthService = inject(AuthService);
  private readonly _chatViewCOntrol: ChatViewControlService = inject(ChatViewControlService);


  AllChats: any[] = [];



  ngOnInit(): void {
    this.getAllChats()
  }



  private getAllChats() {
    debugger
    this._allChatsService.GetAllChats().subscribe((allchats: any) => {
      this.AllChats = allchats
    })
  }


  openChat(chat: any) {
    debugger
    this._chatViewCOntrol.setCurrentChat(chat);
  }



  getImage(img: string, name: any): string {
    if (img.length > 50)
      return img;
    return this._auth.generateFallbackImage(name);
  }
}
