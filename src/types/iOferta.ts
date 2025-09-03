import {iPlano} from "./iPlano";
import {iSVA} from "./iSVA";

export interface iOferta {
  uuid_oferta: string;
  nome_oferta: string;
  franquia: number;
  valor: number;
  valor_nao_promocional: number;
  descrição_oferta: string;
  plano: iPlano;
  sva: iSVA;
  caracteristicas: string;
}
