import {inject} from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './../services/auth';

export const AdminGuard: CanActivateFn = () => {
//canactivatefn es una forma de escribir guards en angular se ejecuta antes de cargar una ruta protegida 
    const authservice = inject(AuthService);
    const router = inject(Router);
    const user = authservice.getUsuario();
//obtiene el servicio de sutenticacion , y router obtiene para poder redirigir si no cumple la condicion
//recupera el usuario autenticado usando getusuario del servicio de autenticacion
    if (user && user.rol === 'admin'){
        return true;
    }
    router.navigate(['/dashboard']);
    return false;
}