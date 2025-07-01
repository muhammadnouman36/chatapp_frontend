export class button {
  routerLink: string;
  buttonText: string;
  buttonIcon: string;

  constructor(data?: Partial<button>) {
    this.routerLink = data?.routerLink ?? '';
    this.buttonText = data?.buttonText ?? 'Submit';
    this.buttonIcon = data?.buttonIcon ?? 'fab fa-apple';
  }
}