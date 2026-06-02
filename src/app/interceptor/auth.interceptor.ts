import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './../services/auth';


export const AuthInterceptor : HttpInterceptorFn =(req, next)=> {

     const authservice = inject(AuthService);
     const token = authservice.getToken();
//obtiene el servicio de autenticcion usando inject y racupera el token guardado gettoken 
     if(token){

        const clonedReq = req.clone({
            setHeaders: { 'x-auth-token': token }
//si hay token clona la peticion reqclone y le agrefga una header personalizado
        });

        return next (clonedReq);

     }
     return next(req);

    };
