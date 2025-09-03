import {iEndereco} from "./iEndereco";
import {iLinha} from "./iLinha";
import {iOferta} from "./iOferta";

export interface iContrato {
  uuid: string;
  situacao: string;
  endereco: iEndereco;
  oferta: iOferta;
  linhas: iLinha;
  observacoes: string;
  data_inicial_bloqueio: string;
  data_final_bloqueio: string;
}
