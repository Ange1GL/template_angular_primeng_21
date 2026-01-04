import { LoginPageComponent } from "@/app/feature/auth/page/login-page/login-page.component";
import { Routes } from "@angular/router";

export const AUTH_ROUTES: Routes = [
    {
        path: 'login',
        loadComponent() {
            return import('@/app/feature/auth/page/login-page/login-page.component').then(m => m.LoginPageComponent);
        },
    }
];