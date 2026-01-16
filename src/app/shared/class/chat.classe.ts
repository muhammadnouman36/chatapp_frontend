import { BehaviorSubject, Observable } from "rxjs";

export class randomChatSubject {
    private randomMessage: BehaviorSubject<string | any> = new BehaviorSubject<string | any>(null);
    private randomPartnerName: BehaviorSubject<string> = new BehaviorSubject<string>('Anonymous');
    private totalUserCounts: BehaviorSubject<any> = new BehaviorSubject<any>(null);
    private isPartnerLeft: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);
    private isPartnerFound: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);
    private isPartnerAvaliable: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);
    private isUserNameAlreadyExsists: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);
    private isTyping: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    private isPartnerTyping: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);



    public setRandomMessage(message: string) {
        this.randomMessage.next(message);
    }

    public getRandomMessage(): Observable<any> {
        return this.randomMessage.asObservable();
    }


    public setRandomPartnerName(partnerName: string) {
        this.randomPartnerName.next(partnerName);
    }

    public getRandomPartnerName(): Observable<string> {
        return this.randomPartnerName.asObservable();
    }


    public settotalUsersCounts(counts: any) {
        this.totalUserCounts.next(counts);
    }

    public gettotalUsersCounts(): Observable<string> {
        return this.totalUserCounts.asObservable();
    }
    public setIsPartnerLeft(res: boolean | null) {
        this.isPartnerLeft.next(res);
    }

    public getIsPartnerLeft(): Observable<boolean | null> {
        return this.isPartnerLeft.asObservable();
    }
    public setIsPartnerFound(res: boolean | null) {
        this.isPartnerFound.next(res);
    }

    public getIsPartnerFound(): Observable<boolean | null> {
        return this.isPartnerFound.asObservable();
    }
    public setisPartnerAvaliable(res: boolean | null) {
        this.isPartnerAvaliable.next(res);
    }

    public getisPartnerAvaliable(): Observable<boolean | null> {
        return this.isPartnerAvaliable.asObservable();
    }
    public setIsUserNameAlreadyExsists(res: boolean | null) {
        this.isUserNameAlreadyExsists.next(res);
    }

    public getIsUserNameAlreadyExsists(): Observable<boolean | null> {
        return this.isUserNameAlreadyExsists.asObservable();
    }


    public setTypingStatus(status:boolean){
        this.isTyping.next(status);
    }
    public getTypingStatus():Observable<boolean> {
        return this.isTyping.asObservable();
    }
    public setPartnerTypingStatus(status:boolean){
        this.isPartnerTyping.next(status);
    }
    public getPartnerTypingStatus():Observable<boolean>{
        return this.isPartnerTyping.asObservable();
    }


}