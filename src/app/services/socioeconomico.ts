import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Socioeconomico } from '../Interfaces';
@Injectable({
  providedIn: 'root',
})
export class SocioeconomicoService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/socioeconomico';
//inyecta al cliente htto de angular para hacer peticiones backend y define la url  

 getByFamilia(familiaId: string): Observable<Socioeconomico> {
  return this.http.get<Socioeconomico>(`${this.apiUrl}/familia/${familiaId}`);
//devuelve ek registro de una famila especifico retorna en un observable 
}

   upsert(familiaId: string, data: Socioeconomico): Observable<{ socio: Socioeconomico; created: boolean }> {
    return this.http.post<{ socio: Socioeconomico; created: boolean }>(`${this.apiUrl}/familia/${familiaId}`, data);
//crea o actualiza los datos de socioeconomico de esa famlia retorna actualizado 
}

 delete(familiaId: string):Observable<{msg:string}>{
  return this.http.delete<{msg :string}>(`${this.apiUrl}/familia/${familiaId}`);

//elimina los datos socieconomicos asociados a esa familia y retorna un msg 
 }

}