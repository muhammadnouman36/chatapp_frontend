import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { environment } from '../../../../environment/environment';
import { randomChatSubject } from '../../class/chat.classe';

@Injectable({
  providedIn: 'root'
})
export class ChatHubService {
  public hubConnection!: HubConnection;

  public randomChatSubject : randomChatSubject = new randomChatSubject();

  private hubLink: string = environment.hubLiveUrl;

  constructor(
  ) {

  }

  startConnection(username: string) {
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.hubLink)
      .build();

    this.hubConnection
      .start()
      .then(() => {
        console.log('Connection started');
        this.hubConnection.invoke('RegisterUser', username);
      })
      .catch(err => console.error(err));

    this.hubConnection.on('PartnerFound', (partnerName: string) => {
      console.log('Connected to:', partnerName);
      this.randomChatSubject.setRandomPartnerName(partnerName);
      this.randomChatSubject.setIsPartnerLeft(false);
      this.randomChatSubject.setIsPartnerFound(true);
      this.randomChatSubject.setisPartnerAvaliable(true);

    });

    this.hubConnection.on('ReceiveMessage', (message) => {
      console.log("msg", message);
      this.randomChatSubject.setRandomMessage(message);
    });

    this.hubConnection.on('PartnerLeft', () => {
      console.log('Partner disconnected');
      this.randomChatSubject.setIsPartnerLeft(true);
    });

    this.hubConnection.on('ConnectionStatsUpdated', (stats) => {
      // this.totalUserCounts.next(stats);
      this.randomChatSubject.settotalUsersCounts(stats);
    });

    this.hubConnection.on('NoPartnerAvailable', () => {
      console.log('No partner available right now. Waiting for someone to join...');
      this.randomChatSubject.setisPartnerAvaliable(false);
    });
  }



  public sendMessage(message: string) {
    this.hubConnection.invoke('SendRandomMessage', message);
  }



  public skipPartner() {
    this.hubConnection.invoke("SkipAndConnectNext").catch(err => console.error(err));
  }


  public disconnect() {
    this.hubConnection.stop();
  }

}
