import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pecuario } from '../Interfaces';
@Injectable({ providedIn: 'root' })
export class PecuarioService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/pecuario';
// inyecta el cliente http de angular para poder hacer peticiones al backend y define Url base
  getByFamilia(familiaId: string): Observable<Pecuario[]> {
    return this.http.get<Pecuario[]>(`${this.apiUrl}/familia/${familiaId}`);
//Devuelve todos los registros pecuarios asociados a una familia y Retorna un Observable<Pecuario[]>
  }

  create(familiaId: string, data: Pecuario): Observable<Pecuario> {
    return this.http.post<Pecuario>(`${this.apiUrl}/familia/${familiaId}`, data);
// Crea un nuevo registro pecuario para esa familia  y data es el objeto con los datos del ganado/animales (tipo, cantidad, producción.Retorna el objeto creado (Observable<Pecuario>).
  }

  delete(id: string): Observable<{msg: string}> {
    return this.http.delete<{msg: string}>(`${this.apiUrl}/${id}`);
  //Elimina un registro pecuario , Retorna un objeto con un mensaje (Observable<{ msg: string }>)
  }
}