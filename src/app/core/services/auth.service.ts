import { Injectable } from '@angular/core';
import { getFirebaseBackend } from '../../authUtils';
import { User } from '../models/auth.models';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { GlobalComponent } from "../../global-component";

const AUTH_API = GlobalComponent.API_URL + "auth/";

const httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};


@Injectable({ providedIn: 'root' })

/**
 * Auth-service Component
 */
export class AuthenticationService {


    hasRole(role: string): boolean {
        const user = this.getcurrentuser();
        return !!user?.roles?.includes(role);
    }

    isClient(): boolean {
        return this.hasRole("ROLE_CLIENT");
    }

    isAdmin(): boolean {
        return this.hasRole("ROLE_ADMIN");
    }



    user!: User;
    currentUserValue: any;

    private currentUserSubject: BehaviorSubject<User>;
    // public currentUser: Observable<User>;

    constructor(private http: HttpClient,) {
        this.currentUserSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('currentUser')!));
        // this.currentUser = this.currentUserSubject.asObservable();
    }


    register(data: any) {

        return this.http.post(AUTH_API + 'signup', data, httpOptions);
    }
    verify(data: any) {

        return this.http.post(AUTH_API + 'verify', data, httpOptions);
    }
    verifyOTP(code: string, email: string) {
        return this.http.post(AUTH_API + 'verify-reset', { code, email }, httpOptions);
    }
    updatePassword(email: string, password: string, code: string) {
        return this.http.post(AUTH_API + 'change-pass', { email, password, code }, httpOptions);
    }
    /**
     * Performs the auth
     * @param email email of user
     * @param password password of user
     */
    login(email: string, password: string) {
        // return getFirebaseBackend()!.loginUser(email, password).then((response: any) => {
        //     const user = response;
        //     return user;
        // });

        return this.http.post(AUTH_API + 'signin', {
            email,
            password
        }, httpOptions);
    }

    /**
     * Returns the current user
     */
    public currentUser(): any {
        return getFirebaseBackend()!.getAuthenticatedUser();
    }

    // auth.service.ts
    async logout(): Promise<void> {
        const token = localStorage.getItem('access_token');
        const headers = { 'Authorization': `Bearer ${token}` };

        try {
            await this.http.post(AUTH_API + 'signout', {}, { headers }).toPromise();

            // Nettoyage localStorage et état
            localStorage.removeItem('currentUser');
            this.clearTokens()
            this.currentUserSubject.next(null!);
        } catch (err) {
            console.error('Logout error', err);
        }
    }



    /**
     * Reset password
     * @param email email
     */
    resetPassword(email: string): Observable<any> {
        return this.http.post(AUTH_API + 'reset-pass', { email }, httpOptions);
    }



    refreshToken(): Observable<any> {
        const refreshToken = this.getRefreshToken();
        if (!refreshToken) return throwError(() => 'No refresh token found');
        return this.http.post(AUTH_API + 'refreshtoken', { refreshToken });

    }


    getAccessToken(): string | null {
        return localStorage.getItem('access_token');
    }

    getRefreshToken(): string | null {
        return localStorage.getItem('refresh_token');
    }
    saveAccessToken(token: string) {
        localStorage.setItem('access_token', token);
    }
    saveRefreshToken(token: string) {
        localStorage.setItem('refresh_token', token);
    }
    clearTokens() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    }
    clearUser() {
        localStorage.removeItem('currentUser');
    }

    getcurrentuser(): User | null {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            const user = JSON.parse(storedUser) as User;
            return user;
        }
        return null;
    }
    isAuthenticated(): boolean {
        const token = this.getAccessToken();
        const user = this.getcurrentuser();
        return !!token && !!user;
    }
    isValidated(): boolean {
        const user = this.getcurrentuser();
        return user?.status === true;
    }
}

