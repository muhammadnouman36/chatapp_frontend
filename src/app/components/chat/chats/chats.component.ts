import { Component, inject, OnInit } from '@angular/core';
import { ChatsSearchComponent } from '../chats-search/chats-search.component';
import { AllChatsService } from '../../../shared/services/chats/all-chats.service';
import { AuthService } from '../../../shared/services/auth.service';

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


  AllChats: any[] = [];



  ngOnInit(): void {
    this.getAllChats()
  }



  private getAllChats() {
    this._allChatsService.GetAllChats().subscribe((allchats: []) => {
      this.AllChats = allchats
    })
  }



  getImage(img: string, name: any): string {
    if (img.length > 50)
      return img;
    return this._auth.generateFallbackImage(name);
  }
}
