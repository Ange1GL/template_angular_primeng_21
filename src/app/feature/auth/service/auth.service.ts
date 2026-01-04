


import { ResponseDTO } from '@/app/core/model/response.dto';
import { AuthRespondeDto } from '@/app/feature/auth/models/auth-responde.dto';
import { LoginRequestDto } from '@/app/feature/auth/models/login.request.dto';
import { environment } from '@/environments/environment';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

    private readonly url = environment.apiUrl;
    private readonly httpClient = inject(HttpClient);
    private jwtToken: string | null = null;
    login(request: LoginRequestDto): Observable<ResponseDTO<AuthRespondeDto>> {
        return this.httpClient.post<ResponseDTO<AuthRespondeDto>>(`${this.url}/auth/login`, request).pipe(
            tap(res => {
                this.jwtToken = res.data?.token ?? null; 
                console.log('Token almacenado en AuthService: interceptor', this.jwtToken);
            })
        );
    }

    getToken(): string | null {
        return this.jwtToken;
    }

    logout() {
        this.jwtToken = null;
    }


}