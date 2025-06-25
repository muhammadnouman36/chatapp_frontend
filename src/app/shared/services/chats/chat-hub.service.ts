import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class ChatHubService {
  public hubConnection!: HubConnection;
  public randomMessage: BehaviorSubject<any> = new BehaviorSubject<any>(null);


  private hubLink: string = "http://localhost:7206/ChatHub";
  // private hubLink: string = "https://banamcode-chatapp-backend.up.railway.app/ChatHub";


  constructor(
    private _auth: AuthService
  ) {

  }

  startConnection(username: string) {
    this.createHubConnection();
    this.registerEventHandlers();
    this.startHub(username);
  }

  private createHubConnection() {
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.hubLink)
      .build();
  }

  private startHub(username: string) {
    this.hubConnection
      .start()
      .then(() => {
        console.log('Connection started');
        this.hubConnection.invoke('RegisterUser', username);
      })
      .catch(err => console.error('Hub start error:', err));
  }

  private registerEventHandlers() {
    this.hubConnection.on('PartnerFound', (partnerName: string) => {
      console.log('Connected to:', partnerName);
    });

    this.hubConnection.on('ReceiveMessage', (message) => {
      this.randomMessage.next(message);
    });

    this.hubConnection.on('PartnerLeft', () => {
      console.log('Partner disconnected');
    });
  }



  sendMessage(message: string) {
    this.hubConnection.invoke('SendRandomMessage', message);
  }

  disconnect() {
    this.hubConnection.stop();
  }

}
