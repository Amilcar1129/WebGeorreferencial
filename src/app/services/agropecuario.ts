import { inject, Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
import {Agropecuario} from '../Interfaces';
@Injectable({
  providedIn: 'root',
})
export class AgropecuarioService {
  
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/agropecuario';
//inyecta el cliente http de angular para hacer peticiones al backend
//de4fine la url base 
getByFamilia(familiaId: string): Observable<Agropecuario []>{
  return this.http.get<Agropecuario[]>(`${this.apiUrl}/familia/${familiaId}`);
//devuelve todos los registros de agropecuarios asociados a una familia específica retorna un Observable que emite un array de objetos Agropecuario
}

create(familiaId: string, data: Agropecuario): Observable<Agropecuario> {
    return this.http.post<Agropecuario>(`${this.apiUrl}/familia/${familiaId}`, data);
 //crea un nuevo registro agropecuario para esa familia: data es el objecto con los datos
 //del cultivo  y retorna un Observable que emite el objeto Agropecuario creado con su id asignado por el backend
  }

update(id: string, data: Partial<Agropecuario>): Observable<Agropecuario> {
    return this.http.put<Agropecuario>(`${this.apiUrl}/${id}`, data);
  //actualiza un registro agropecuario existente identificado por su id con los datos proporcionados en data, que es un objeto parcial de Agropecuario (puede contener solo algunos campos para actualizar) y retorna un Observable que emite el objeto Agropecuario actualizado.
  }

delete(id: string): Observable<{msg: string}> {
    return this.http.delete<{msg: string}> (`${this.apiUrl}/${id}`);
  //elimina un registro agropecuario identificado por su id y retorna un Observable 
  }
}
