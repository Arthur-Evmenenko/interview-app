import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { PollDetailsPageComponent } from './pages/poll-details-page/poll-details-page.component';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    title: 'Login - QuickPoll',
    component: LoginPageComponent,
  },
  {
    path: 'home',
    title: 'Home - QuickPoll',
    component: HomePageComponent,
    canActivate: [authGuard],
  },
  {
    path: 'poll/:id',
    title: 'Poll Details - QuickPoll',
    component: PollDetailsPageComponent,
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
