import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
    public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

    private currentUserIdSubject = new BehaviorSubject<number | null>(this.getUserId());
    public currentUserId$ = this.currentUserIdSubject.asObservable();

    constructor() { }

    // Mock login
    login(email: string, password: string): Observable<boolean> {
        return new Observable(observer => {
            // Simulate API call
            setTimeout(() => {
                if (email && password) {
                    const mockUserId = 1; // Mock user ID
                    localStorage.setItem('auth_token', 'mock_token_' + Date.now());
                    localStorage.setItem('user_id', mockUserId.toString());
                    localStorage.setItem('user_email', email);

                    this.isAuthenticatedSubject.next(true);
                    this.currentUserIdSubject.next(mockUserId);

                    observer.next(true);
                    observer.complete();
                } else {
                    observer.next(false);
                    observer.complete();
                }
            }, 500);
        });
    }

    // Mock logout
    logout(): void {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_id');
        localStorage.removeItem('user_email');

        this.isAuthenticatedSubject.next(false);
        this.currentUserIdSubject.next(null);
    }

    // Check if user is authenticated
    isAuthenticated(): boolean {
        return this.hasToken();
    }

    // Get current user ID
    getCurrentUserId(): number | null {
        return this.getUserId();
    }

    // Get current user email
    getCurrentUserEmail(): string | null {
        return localStorage.getItem('user_email');
    }

    // Private helper methods
    private hasToken(): boolean {
        return !!localStorage.getItem('auth_token');
    }

    private getUserId(): number | null {
        const userId = localStorage.getItem('user_id');
        return userId ? parseInt(userId, 10) : null;
    }
}
