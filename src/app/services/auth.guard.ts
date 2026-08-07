import { inject, Injectable } from '@angular/core';
import { CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { map, Observable, of } from 'rxjs';

import { LoginService } from './login.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  private static isLoggedOut = false;
  private readonly router = inject(Router);
  private readonly loginService = inject(LoginService);

  canActivate(_route: unknown, state: RouterStateSnapshot): boolean | Observable<boolean> {
    if (AuthGuard.isLoggedOut) {
      localStorage.removeItem('authToken');
      localStorage.setItem('postLoginRedirect', state.url);
      void this.router.navigate(['/login']);
      return false;
    }

    if (typeof window !== 'undefined' && window.localStorage.getItem('authToken')) {
      return true;
    }

    return this.loginService.ensureGuestLogin().pipe(
      map(ok => {
        if (!ok) {
          localStorage.setItem('postLoginRedirect', state.url);
          void this.router.navigate(['/login']);
          return false;
        }

        return true;
      })
    );
  }

  static login(): void {
    AuthGuard.isLoggedOut = false;
  }

  static logout(): void {
    AuthGuard.isLoggedOut = true;
    if (typeof window === 'undefined') {
      return;
    }

    for (const key of [
      'authToken',
      'bingo_player_auth_user_v1',
      'bingo_player_context_v1',
      'postLoginRedirect'
    ]) {
      window.localStorage.removeItem(key);
    }
  }
}
