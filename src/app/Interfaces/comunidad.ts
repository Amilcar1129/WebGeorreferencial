export interface Comunidad {
  id ?: string;
  nombre: string;
  parroquia: string;
  canton: string;
  latitud: number;
  longitud: number;
  creado_por?: string;
  created_at?: string;
  distancia?: number;

}