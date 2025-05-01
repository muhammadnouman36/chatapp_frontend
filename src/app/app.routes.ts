import { Routes } from '@angular/router';
import { authGuard } from './shared/guard/auth.guard';

export const routes: Routes = [
    {
        canActivate: [authGuard],
        path: "",
        loadComponent: () => import('../app/components/chat/chat-preview/chat-preview.component').then(c => c.ChatPreviewComponent)
    },
    {
        path: "authentication",
        loadComponent: () => import('../app/components/authentication/login-signup/login-signup.component').then(a => a.LoginSignupComponent)
    },
    {
        canActivate: [authGuard],
        path: "layout",
        loadComponent: () => import('../app/shared/components/layout/layout.component').then(l => l.LayoutComponent)
    },
    {
        path: '**',
        redirectTo: 'authentication',
    },
];
