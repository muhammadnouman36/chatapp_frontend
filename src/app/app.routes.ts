import { Routes } from '@angular/router';
import { authGuard } from './shared/guard/auth.guard';
import path from 'path';
import { Component } from '@angular/core';
import { HeaderComponent } from './shared/components/header/header.component';

export const routes: Routes = [
    // {
        // canActivate : [authGuard],
    //     path : "",
    //     loadComponent : ()=> import('../app/components/chat/chat-preview/chat-preview.component').then(c => c.ChatPreviewComponent)
    // },
    // {
    //     path : "authentication",
    //     loadComponent : ()=> import('../app/components/authentication/login-signup/login-signup.component').then(a => a.LoginSignupComponent)
    // }
  { path : "header",
     component : HeaderComponent} 
];
