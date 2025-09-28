import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { AuthService } from './auth';

// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };

export const authGuard: CanMatchFn = (route, url) => {
  const authService = inject(AuthService);
  const rotuer = inject(Router);
  console.log(
    'authService.getUserIsAuthenticated()',
    authService.getUserIsAuthenticated()
  );

  if (!authService.getUserIsAuthenticated()) {
    rotuer.navigateByUrl('/auth');
  }
  return authService.getUserIsAuthenticated();
};
