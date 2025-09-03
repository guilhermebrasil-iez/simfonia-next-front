import api from "..";

export interface iTipos {
  tipos_cliente: string[];
}

export async function getLerClientes(): Promise<iTipos> {
  const response = await api.get(`/cliente/tipos`);
  return response.data;
}
