import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comunidad } from '../Interfaces';
import { FeatureCollection } from 'geojson';
@Injectable({ providedIn: 'root' })
export class ComunidadService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/comunidades';

  getAll(): Observable<Comunidad[]> {
    return this.http.get<Comunidad[]>(this.apiUrl);
  }
  getById(id: string): Observable<Comunidad> {
    return this.http.get<Comunidad>(`${this.apiUrl}/${id}`);
  }
  create(data: Comunidad): Observable<Comunidad> {
    return this.http.post<Comunidad>(this.apiUrl, data);
  }

  update(id: string, data: Partial<Comunidad>): Observable<Comunidad> {
    return this.http.put<Comunidad>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: string): Observable<{ msg: string }> {
     return this.http.delete<{ msg: string }>(`${this.apiUrl}/${id}`);

// elimina una comunidad por su id
}

  getGeoJSON(params?: { canton?: string }): Observable<FeatureCollection> {
   let url = `${this.apiUrl}/geojson`;
  if (params?.canton) url += `?canton=${params.canton}`;
  return this.http.get<FeatureCollection>(url);
}


  getByRadio(lat: number, lng: number, radioKm: number): Observable<Comunidad[]> {
    return this.http.get<Comunidad[]>(
     `${this.apiUrl}/radio?lat=${lat}&lng=${lng}&radio_km=${radioKm}`
  );
}

}
