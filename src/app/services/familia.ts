import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Familia, RespuestaFamiliaCompleta } from '../Interfaces';

@Injectable({ providedIn: 'root' })
export class FamiliaService {
  private apiUrl = 'http://localhost:3000/api/familias';
//define la url base 
  private http = inject(HttpClient);
//inyecta  el cliente http de angular para poder acer peticiones al backend
  getAll(): Observable<Familia[]> {
    return this.http.get<Familia[]>(this.apiUrl);
    //devuelve un arrreglo de familias (Observable<Familia[]>).
  }

  create(data: Familia): Observable<Familia> {
    return this.http.post<Familia>(this.apiUrl, data);
    //crea una familia y devuelve el objecto creado (Observable<Familia>)
  }

  getCompleta(id: string): Observable<RespuestaFamiliaCompleta> {
    return this.http.get<RespuestaFamiliaCompleta>(`${this.apiUrl}/${id}/completa`);
   //devulve una familia junto con sus datos relacionados (comunidad, socioeconomico, agropecuarios y pecuarios) (Observable<RespuestaFamiliaCompleta>)
  }

  update(id: string, data: Partial<Familia>): Observable<Familia> {
    return this.http.put<Familia>(`${this.apiUrl}/${id}`, data);
    //actualiza los datos de una familia y devuelve el objecto actualizado
  }

delete(id: string): Observable<{ msg: string }> {
  return this.http.delete<{ msg: string }>(`${this.apiUrl}/${id}`);
    //elimina una familia y devuelve un objecto con un sms (Observable<{ msg: string }>)
  }

}