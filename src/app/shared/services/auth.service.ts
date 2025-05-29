import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { isPlatformBrowser } from '@angular/common';




interface DecodedToken {
    exp: number;
    Type: string;
    ID: number;
}


@Injectable({
    providedIn: 'root'
})


export class AuthService {


    isBrowser: boolean = false;
    private readonly TOKEN_KEY = 'token';
    private isAuthenticatedSubject = new BehaviorSubject<boolean>(
        this.hasValidToken()
    );

    private userRoleSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);
    public userRole$: Observable<string | null> = this.userRoleSubject.asObservable();

    constructor(
        private router: Router,
        private toastr: ToastrService,
        @Inject(PLATFORM_ID) private platformId: object) {
        this.isBrowser = isPlatformBrowser(this.platformId);
    }



    saveToken(token: string): void {
        localStorage.setItem(this.TOKEN_KEY, token);
        this.isAuthenticatedSubject.next(true);
    }

    getToken(): string | null {
        if (this.isBrowser) {
            return localStorage.getItem(this.TOKEN_KEY);
        } else {
            return ""
        }
    }

    private decodeToken(token: string): DecodedToken {
        try {
            return jwtDecode<DecodedToken>(token);
        } catch (error) {
            console.error('Error decoding token:', error);
            return { exp: 0, Type: '', ID: 0 };
        }
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('userDetails');
        sessionStorage.clear();
        this.isAuthenticatedSubject.next(false);
        this.router.navigate(['/']);
        this.toastr.info('You have been logged out', 'Session Ended');
    }

    isTokenExpired(token: string | null): boolean {
        ;
        if (!token) return true;
        const decodedToken = this.decodeToken(token);
        return Date.now() >= decodedToken.exp * 1000;
    }

    isAuthenticated(): Observable<boolean> {
        return this.isAuthenticatedSubject.asObservable();
    }

    hasValidToken(): boolean {
        const token = this.getToken();
        return !!token && !this.isTokenExpired(token);
    }

    getUserRole(): string | null {
        const token = this.getToken();
        if (!token) {
            this.userRoleSubject.next(null);
            return null;
        }
        const decodedToken = this.decodeToken(token);
        const role = decodedToken.Type;
        this.userRoleSubject.next(role);
        return role;
    }

    getUserId(): number | null {
        const token = this.getToken();
        if (!token) return null;
        const decodedToken = this.decodeToken(token);
        return decodedToken.ID;
    }

    getUserDetails(): any {
        const token = this.getToken();
        if (!token) return null;
        const userDetails = localStorage.getItem('userDetails');
        return userDetails;
    }

    checkTokenExpiryAndLogout(): void {
        if (!this.hasValidToken()) {
            this.logout();
        }
    }

    generateFallbackImage(firstName: string | null): string {
        const initial = firstName?.charAt(0).toUpperCase();
        return `https://placehold.co/96x96?text=${initial}`;
    }


    canActivate(): boolean {
        if (this.hasValidToken()) {
            return true;
        } else {
            this.toastr.warning('Please log in to access this page', 'Unauthorized');
            this.router.navigate(['/authentication']);
            return false;
        }
    }



    saveCredentials(email: string, password: string) {
        localStorage.setItem('credentials', JSON.stringify({ email, password }));
    }

    getSavedCredentials() {
        if (this.isBrowser) {
            const credentials = localStorage.getItem('credentials');
            return credentials ? JSON.parse(credentials) : null;
        }
    }

    clearSavedCredentials() {
        localStorage.removeItem('credentials');
    }

    getUserFullName(): string {
        const userDetailsString = localStorage.getItem('userDetails');
        if (!userDetailsString) return '';
        const userDetails = JSON.parse(userDetailsString);
        const firstName = userDetails?.firstName || '';
        const lastName = userDetails?.lastName || '';
        return `${firstName} ${lastName}`.trim();
    }
}
