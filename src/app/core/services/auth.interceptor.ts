import { Injectable } from '@angular/core';
import {
    HttpInterceptor,
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { AuthenticationService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    private isRefreshing = false;

    constructor(private authService: AuthenticationService) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const token = this.authService.getAccessToken();

        let authReq = req;

        if (token) {
            authReq = req.clone({
                setHeaders: { Authorization: `Bearer ${token}` }
            });
        }

        return new Observable<HttpEvent<any>>((observer) => {
            next.handle(authReq).subscribe({
                next: (event) => observer.next(event),
                error: async (error: any) => {
                    if (error instanceof HttpErrorResponse && error.status === 401 && !this.isRefreshing) {
                        this.isRefreshing = true;

                        try {
                            const newTokens: any = await this.authService.refreshToken().toPromise();
                            if (newTokens && newTokens.accessToken) {
                                this.authService.saveAccessToken(newTokens.accessToken);
                                this.authService.saveRefreshToken(newTokens.refreshToken)
                                const cloned = req.clone({
                                    setHeaders: { Authorization: `Bearer ${newTokens.accessToken}` }
                                });

                                next.handle(cloned).subscribe({
                                    next: (res) => observer.next(res),
                                    error: (err) => observer.error(err),
                                    complete: () => observer.complete(),
                                });
                            } else {
                                this.authService.clearTokens();
                                this.authService.clearUser()
                                observer.error(error);
                            }
                        } catch (refreshErr) {
                            this.authService.clearTokens();
                            this.authService.clearUser()

                            observer.error(refreshErr);
                        } finally {
                            this.isRefreshing = false;
                        }
                    } else {
                        observer.error(error);
                    }
                },
                complete: () => observer.complete(),
            });
        });
    }
}
