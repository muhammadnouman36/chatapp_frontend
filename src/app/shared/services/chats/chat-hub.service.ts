import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class ChatHubService {
  private connection!: HubConnection;
  private messageSubject: Subject<any> = new Subject<any>();
  private broadcastMessages: Subject<any> = new Subject<any>();
  private privateMessages: Subject<any> = new Subject<any>();
  
  constructor(
    private _auth : AuthService
  ) {
    // Create the SignalR connection to the backend hub
    this.connection = new HubConnectionBuilder()
      .withUrl(`http://localhost:7206/ChatHub`)  // Adjust the URL to match your backend
      .build();
      // ?userId=${this._auth.getUserId()}
    // const token = localStorage.getItem('token');
    // this.connection = new HubConnectionBuilder()
    //   .withUrl('https://your-api-url/chatHub', {
    //     accessTokenFactory: () => token || ''
    //   })
    //   .withAutomaticReconnect()
    //   .build();


    // Set up the listener for messages from the hub
    this.connection.on('ReceiveMessage', (userId: string, message: string , userName : any , timestamp : any) => {
      // Push received messages to the subject
      this.messageSubject.next({ userId, message , userName , timestamp });
    });

    this.connection.on('ReceiveMessageFromAll', (sender: string, message: string) => {
      this.broadcastMessages.next({ sender, message });
    });
    
    // Listen for private messages
    this.connection.on('ReceivePrivateMessage', (sender: string, message: string) => {
      this.privateMessages.next({ sender, message });
    });

    this.connection.on('ReceiveFriendMessage', (message: any) => {
      debugger
      console.log(`Message received: ${message.Content} from ${message.SenderId} at ${message.Timestamp}`);
      
      // Process and display the message (e.g., append to the message list)
      this.messageSubject.next({message});
    });


  }

  public startConnection(): void {
    this.connection.start()
      .then(() => console.log('SignalR connection established'))
      .catch(err => console.error('Error starting SignalR connection: ', err));
  }

  // Send a message to the server (which will be broadcasted to all clients)
  public sendMessage(userId: number, message: string , userName : string , timestamp :any): void {
    this.connection.invoke('SendMessage', userId, message,userName,timestamp)
      .catch(err => console.error('Error sending message: ', err));
  }

  public sendMessagetoFriend(receiverId: number, messageContent: string): void {
    debugger
    if (this.connection) {
      this.connection.invoke('SendMessageToFriend', receiverId, messageContent)
        .catch(err => console.error(err));
    }
  }

  public receiveMessagetoFriend(callback: (message: any) => void): void {
    if (this.connection) {
      this.connection.on('ReceiveMessage', callback);
    }
  }
  
  

  // Get the received messages from the server
  public getMessages(): Observable<any> {
    return this.messageSubject.asObservable();
  }


  public addMessageListener(callback: (userId: number, message: string) => void): void {
    this.connection.on('ReceiveMessage', callback);
  }

  public joinGroup(groupName: string): void {
    this.connection.invoke('JoinGroup', groupName)
      .catch(err => console.error(err));
  }

  public leaveGroup(groupName: string): void {
    this.connection.invoke('LeaveGroup', groupName)
      .catch(err => console.error(err));
  }

  public sendGroupMessage(groupName: string, userName: string, message: string): void {
    this.connection.invoke('SendMessageToGroup', groupName, userName, message)
      .catch(err => console.error(err));
  }

}
