import { AuthService } from "@/app/feature/auth/service/auth.service";
import { environment } from "@/environments/environment.prod";
import { HttpClient, HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, Observable, switchMap, throwError } from "rxjs";

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
    constructor(private authService: AuthService, private http: HttpClient, private router: Router) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        let token = this.authService.getToken();
        console.log('Token obtenido en el interceptor AAAAAAAAAAAAAAAAAAA:', token);
        // 1️⃣ Añadir JWT si existe
        if (token) {
            req = req.clone({
                setHeaders: { Authorization: `Bearer ${token}` }
            });
        }

        return next.handle(req).pipe(
            catchError((err: HttpErrorResponse) => {
                if (err.status === 401 && token) {
                    return this.http.post<void>(`${environment.apiUrl}/refresh`, {}).pipe(
                        switchMap(() => {
                            const newToken = this.authService.getToken(); 
                            if (newToken) {
                                const clonedReq = req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } });
                                return next.handle(clonedReq);
                            }
                            return throwError(() => err);
                        }),
                        catchError(() => {
                            
                            this.authService.logout();
                            this.router.navigate(['/auth/login']);
                            return throwError(() => err);
                        })
                    );
                }

                return throwError(() => err);
            })
        );
    }
}
