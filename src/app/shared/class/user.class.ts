export class randomUserDeatils {
    id : number;
    firstName: string;
    lastName: string;
    profileBase64: string;

    constructor() {
        this.id = 0;
        this.firstName = "Anonymous";
        this.lastName = "User"
        this.profileBase64 = "https://placehold.co/96x96?text=random";
    };
}