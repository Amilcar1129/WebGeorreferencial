export interface Socioeconomico {
  id?: string;
  ingreso_mensual: number;
  nivel_educativo: string;
  fuente_ingresos: string;
  acceso_servicios: string[]; // ['agua','luz','internet']
}