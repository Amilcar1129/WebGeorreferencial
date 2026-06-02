import { Familia, Comunidad, Socioeconomico, Agropecuario, Pecuario } from './index';

export interface RespuestaFamiliaCompleta {
  familia: Familia;
  comunidad: Comunidad;
  socioeconomico: Socioeconomico;
  agropecuarios: Agropecuario[];
  pecuarios: Pecuario[];
}