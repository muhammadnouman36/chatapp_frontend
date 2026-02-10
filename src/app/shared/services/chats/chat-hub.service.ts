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

  public randomChatSubject: randomChatSubject = new randomChatSubject();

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
    this.hubConnection.on("PartnerTyping", (isTyping: boolean) => {
      console.log("hub typing ststua", isTyping)
      this.randomChatSubject.setPartnerTypingStatus(isTyping);
    });
    // this.getpartnerTypingStatus();
  }



  public sendMessage(message: string, imageBase64: string | null) {
    const payload = {
      message: message,
      imageBase64: imageBase64
    };

    this.hubConnection.invoke('SendRandomMessage', payload);
  }



  public skipPartner() {
    this.hubConnection.invoke("SkipAndConnectNext").catch(err => console.error(err));
  }


  async checkUsernameBeforeConnect(username: string): Promise<boolean> {
    const tempConnection = new HubConnectionBuilder()
      .withUrl(this.hubLink)
      .build();

    await tempConnection.start();

    let isExists = false;

    try {
      isExists = await tempConnection.invoke<boolean>("CheckUsernameExists", username);
      console.log("Username check result:", isExists);
    } catch (err) {
      console.error("Username check failed", err);
      isExists = true;
    }

    await tempConnection.stop();
    return isExists;
  }



  checkUsernameExists(username: string): void {
    this.hubConnection.invoke<boolean>("CheckUsernameExists", username)
      .then(isExists => {
        this.randomChatSubject.setIsUserNameAlreadyExsists(isExists);
      })
      .catch(err => {
        console.error("Username check failed", err);
        this.randomChatSubject.setIsUserNameAlreadyExsists(null);
      });
  }

  onTyping() {
    this.hubConnection.invoke("StartTyping");
  }


  onStopTyping() {
    this.hubConnection.invoke("StopTyping");
  }

  private getpartnerTypingStatus() {
    this.hubConnection.on("PartnerTyping", (isTyping: boolean) => {
      this.randomChatSubject.setPartnerTypingStatus(isTyping);
    });
  }

  public disconnect() {
    this.hubConnection.stop();
  }



}
