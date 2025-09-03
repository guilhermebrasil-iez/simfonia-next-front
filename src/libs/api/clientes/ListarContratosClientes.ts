import api from "..";

export interface iContratos {
  uuid: string;
  nome: string;
  nome_social: string;
  apelido: string;
  telefone_contato: string;
  email: string;
  data_nascimento: string;
  documento: string;
  tipo_cliente: string;
}

export async function getLerClientes(cliente_uuid: string): Promise<iContratos> {
  const response = await api.get(`/cliente/${cliente_uuid}`);
  return response.data;
}
