import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { environment } from '../../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ChatHubService {
  public hubConnection!: HubConnection;
  public randomMessage: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  public randomPartnerName: BehaviorSubject<string> = new BehaviorSubject<string>('Anonymous');
  public totalUserCounts: BehaviorSubject<any> = new BehaviorSubject<any>(null);


  private hubLink: string = environment.hubUrl;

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
      this.randomPartnerName.next(partnerName)

    });

    this.hubConnection.on('ReceiveMessage', (message) => {
      console.log("msg", message);
      this.randomMessage.next(message);
    });

    this.hubConnection.on('PartnerLeft', () => {
      console.log('Partner disconnected');
      // Reset UI or show waiting screen
    });

    this.hubConnection.on('ConnectionStatsUpdated', (stats) => {
      this.totalUserCounts.next(stats);
    });

    this.hubConnection.on('NoPartnerAvailable', () => {
      alert('No partner available right now. Waiting for someone to join...');
    });
  }



  sendMessage(message: string) {
    this.hubConnection.invoke('SendRandomMessage', message);
  }


  getRandomUsersCounts() {
    // this.hubConnection.invoke('GetConnectionStats').then(stats => {
    //   console.log('Stats:', stats);
    // });
  }

  public skipPartner() {
    this.hubConnection.invoke("SkipAndConnectNext").catch(err => console.error(err));
  }


  disconnect() {
    this.hubConnection.stop();
  }

}
