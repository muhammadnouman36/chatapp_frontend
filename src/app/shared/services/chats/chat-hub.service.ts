import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

@Injectable({
  providedIn: 'root'
})
export class ChatHubService {
  private connection!: HubConnection;
  private messageSubject: Subject<any> = new Subject<any>();

  constructor() {
    // Create the SignalR connection to the backend hub
    this.connection = new HubConnectionBuilder()
      .withUrl('https://localhost:7206/ChatHub')  // Adjust the URL to match your backend
      .build();

    // Set up the listener for messages from the hub
    this.connection.on('ReceiveMessage', (userId: string, message: string) => {
      // Push received messages to the subject
      this.messageSubject.next({ userId, message });
    });

  }

  public startConnection(): void {
    this.connection.start()
      .then(() => console.log('SignalR connection established'))
      .catch(err => console.error('Error starting SignalR connection: ', err));
  }

  // Send a message to the server (which will be broadcasted to all clients)
  public sendMessage(userId: number, message: string): void {
    this.connection.invoke('SendMessage', userId, message)
      .catch(err => console.error('Error sending message: ', err));
  }

  // Get the received messages from the server
  public getMessages(): Observable<any> {
    return this.messageSubject.asObservable();
  }

}
