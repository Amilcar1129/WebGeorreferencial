import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {tap } from 'rxjs/operators';
import { Usuario } from '../Interfaces/usuario';

interface LoginResponse {
  token: string;
  user: Usuario;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService { 

  private apiUrl= 'http://localhost:3000/api/auth';

 // constructor(private http:HttpClient, private router: Router) {}
  
  private http = inject(HttpClient);
  private router = inject(Router);
  
   login (email:string, password:string) {

       return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { email, password })
       .pipe( tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
//esto permite que el usuario permanezca autenticado incluso después de recargar la página, ya que el token y la información del usuario se almacenan en el localStorage del navegador.
       })); 
  }

  logout(){
    localStorage.clear();
    this.router.navigate(['/login']);
//limpia todo el localstorage y redirige al usuario a la ruta login 
  }

  getToken():string | null {
  return localStorage.getItem('token');
//recupera el token del localStorage devuelve el string null depenfiendo si esxite 
  }

  getUsuario(): Usuario | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user):null;
  //recupera el objectouser guardado en el localstorage lo conviete en json y si no existe lo devuelve 
  }

  isAuthenticated():boolean{
    return !! this.getToken();
//verifica si hay token en el localstorage devuelve true si hay 
  }
}
