import { iCliente } from "@/types/iCliente";
import api from "..";

export async function getLerClientes(cliente_uuid: string): Promise<iCliente> {
  const response = await api.get(`/cliente/${cliente_uuid}`);
  return response.data;
}
