// src/app/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './../services/auth';

export const AuthGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
//obtiene el servicio de autenticacion para consultae si el usuario esta logeado 
//router para poder redirigir al usuario si no cumple la condicion 
  
  if (authService.isAuthenticated()) {
    return true;
    //valida si el usurario esta autenticado devuelve true el guars permitiendo el acceso
    
  }
  router.navigate(['/login']);
  return false;
  //si no esta autenticado redirige al login y devuelve bloqueando acceso 
};