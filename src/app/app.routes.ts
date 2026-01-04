import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren() {
            return import('@/app/feature/auth/auto.route').then(m => m.AUTH_ROUTES);
        }
    },
    {
        path: 'home',
        loadChildren() {
            return import('@/app/feature/home/home.route').then(m => m.HOME_ROUTES);
        }
    }
];
