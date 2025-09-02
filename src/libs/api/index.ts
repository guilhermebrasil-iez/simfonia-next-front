import axios from 'axios';
import keycloak from '../Keycloak';

const BASE_URL = process.env.NEXT_PUBLIC_URL;

export function getApi() {
  const api = axios.create({
    baseURL: BASE_URL,
  });

  api.interceptors.request.use(
    async (config) => {
      if (keycloak?.token) {
        try {
          await keycloak.updateToken(30);
          config.headers.Authorization = `Bearer ${keycloak.token}`;
        } catch (err) {
          console.error("Erro ao atualizar token:", err);
          keycloak.logout();
        }
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return api;
}

export default getApi();
