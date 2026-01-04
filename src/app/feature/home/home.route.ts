import { Routes } from "@angular/router";



export const HOME_ROUTES: Routes = [
    {
        path: '',
        loadComponent() {
            return import('@/app/feature/home/page/home-page/home-page.component').then(m => m.HomePageComponent);
        }
    }
]