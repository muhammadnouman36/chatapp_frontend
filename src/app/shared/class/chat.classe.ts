import { BehaviorSubject, Observable } from "rxjs";

export class randomChatSubject {
    private randomMessage: BehaviorSubject<string | any> = new BehaviorSubject<string | any>(null);
    private randomPartnerName: BehaviorSubject<string> = new BehaviorSubject<string>('Anonymous');
    private totalUserCounts: BehaviorSubject<any> = new BehaviorSubject<any>(null);
    private isPartnerLeft: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);
    private isPartnerFound: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);
    private isPartnerAvaliable: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);
    private isUserNameAlreadyExsists: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);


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


}