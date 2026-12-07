import { Routes } from '@angular/router';

import { AuthGuard } from './services/auth.guard';
import { adminGuard } from './services/admin.guard';
import { slidecardByPidAuthGuard } from './services/slidecard-bypid-auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cards' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
    data: { loginMode: 'create' }
  },
  {
    path: 'login-create',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
    data: { loginMode: 'create' }
  },
  {
    path: 'setup',
    loadComponent: () => import('./pages/game-setup/game-setup.component').then(m => m.GameSetupComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'cards',
    loadComponent: () => import('./pages/my-cards/my-cards.component').then(m => m.MyCardsComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'singlecard',
    loadComponent: () => import('./pages/singlecard/singlecard.component').then(m => m.SinglecardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'singlecard/:cardId',
    loadComponent: () => import('./pages/singlecard/singlecard.component').then(m => m.SinglecardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'slidecard',
    loadComponent: () => import('./pages/slidecard/slidecard.component').then(m => m.SlidecardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'slidecardbypid',
    loadComponent: () =>
      import('./pages/slidecardbypid/slidecardbypid.component').then(m => m.SlidecardByPidComponent),
    canActivate: [slidecardByPidAuthGuard]
  },
  {
    path: 'slidecardbypid/:pid',
    loadComponent: () =>
      import('./pages/slidecardbypid/slidecardbypid.component').then(m => m.SlidecardByPidComponent),
    canActivate: [slidecardByPidAuthGuard]
  },
  {
    path: 'slidecardbypidx5',
    loadComponent: () =>
      import('./pages/slidecardbypidx5/slidecardbypidx5.component').then(m => m.SlidecardByPidX5Component),
    canActivate: [slidecardByPidAuthGuard]
  },
  {
    path: 'slidecardbypidx5/:pidtx5',
    loadComponent: () =>
      import('./pages/slidecardbypidx5/slidecardbypidx5.component').then(m => m.SlidecardByPidX5Component),
    canActivate: [slidecardByPidAuthGuard]
  },
  {
    path: 'slidecardbypidx3',
    loadComponent: () =>
      import('./pages/slidecardbypidx3/slidecardbypidx3.component').then(m => m.SlidecardByPidX3Component),
    canActivate: [slidecardByPidAuthGuard]
  },
  {
    path: 'slidecardbypidx3/:pidtx3',
    loadComponent: () =>
      import('./pages/slidecardbypidx3/slidecardbypidx3.component').then(m => m.SlidecardByPidX3Component),
    canActivate: [slidecardByPidAuthGuard]
  },
  {
    path: 'winnercard',
    loadComponent: () => import('./pages/winnercard/winnercard.component').then(m => m.WinnercardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin-nav/admin-nav.component').then(m => m.AdminNavComponent),
    canActivate: [adminGuard]
  },
  {
    path: 'Users',
    loadComponent: () => import('./pages/users/users.component').then(m => m.UsersComponent),
    canActivate: [adminGuard]
  },
  {
    path: 'tipyourdj',
    loadComponent: () => import('./pages/tipyourdj/tipyourdj.component').then(m => m.TipYourDjComponent)
  },
  {
    path: 'tipyoudjopt',
    loadComponent: () => import('./pages/tipyourdjopt/tipyourdjopt.component').then(m => m.TipYourDjOptComponent)
  },
  { path: 'tipyourdjopt', pathMatch: 'full', redirectTo: 'tipyoudjopt' },
  {
    path: 'requests',
    loadComponent: () => import('./pages/request/request.component').then(m => m.RequestComponent)
  },
  { path: 'card', pathMatch: 'full', redirectTo: 'slidecard' },
  { path: 'card/:cardId', pathMatch: 'full', redirectTo: 'singlecard/:cardId' },
  {
    path: 'QR-Landing/:userId/:gameId/:callListId/:inning/:cardId',
    loadComponent: () => import('./pages/qr-landing/qr-landing.component').then(m => m.QrLandingComponent)
  },
  {
    path: 'QR-Landing/:userId/:gameId/:callListId/:inning',
    loadComponent: () => import('./pages/qr-landing/qr-landing.component').then(m => m.QrLandingComponent)
  },
  { path: '**', redirectTo: 'cards' }
];
