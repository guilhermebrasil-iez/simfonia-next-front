import {iAparelho} from "./iAparelho";
import {iConsumo} from "./iConsumo";
import {iEndereco} from "./iEndereco";
import {iSimcard} from "./iSimcard";

export interface iLinha {
  uuid: string;
  numero: string;
  portado: boolean;
  operadora_origem: string;
  simcard: iSimcard;
  aparelho: iAparelho;
  e_sim: boolean;
  consumo: iConsumo;
  contrato_uuid: string;
  endereco: iEndereco;
}
