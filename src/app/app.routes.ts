import { Routes } from '@angular/router';
import { authGuard } from './shared/guard/auth.guard';
import { HomeContentComponent } from './components/homePage/home-content/home-content.component';
import { LoginSignupComponent } from '../app/components/authentication/login-signup/login-signup.component';

export const routes: Routes = [
    {
        path: "",
        component: HomeContentComponent
    },
    // {
    //     canActivate: [authGuard],
    //     path: "chat",
    //     loadComponent: () => import('../app/components/chat/chat-preview/chat-preview.component').then(c => c.ChatPreviewComponent)
    // },
    // {
    //     path: "authentication",
    //     loadComponent: () => import('../app/components/authentication/login-signup/login-signup.component').then(a => a.LoginSignupComponent)
    // },
    {
        path: "random-chat",
        loadComponent: () => import('../app/components/randomChat/random-chat/random-chat.component').then(a => a.RandomChatComponent)
    },
    // {
    //     canActivate: [authGuard],
    //     path: "layout",
    //     loadComponent: () => import('../app/shared/components/layout/layout.component').then(l => l.LayoutComponent)
    // },
    {
        path: '**',
        redirectTo: 'authentication',
    },
 ];
