import { iCidades } from "./iCidades";

export interface iEndereco {
  número: string;
  ponto_referencia: string;
  complemento: string;
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: iCidades;
}
