'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import keycloak from '../libs/Keycloak';

interface AuthContextType {
  initialized: boolean;
  authenticated: boolean;
  isLoadingAuth: boolean; // Esta é a propriedade que o DashboardConteudo espera
  keycloak: typeof keycloak;
  login: () => void;
  token: string | undefined;
  tokenParsed: Keycloak.KeycloakTokenParsed | undefined;
  roles: string[]; 
}

const AuthContext = createContext<AuthContextType>({
  initialized: false,
  authenticated: false,
  isLoadingAuth: true, // Começa como true, pois ainda não inicializou
  keycloak,
  login: () => { /* no-op */ },
  token: undefined,
  tokenParsed: undefined,
  roles: []
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [initialized, setInitialized] = useState(false); 
  const [token, setToken] = useState<string | undefined>();
  const [tokenParsed, setTokenParsed] = useState<Keycloak.KeycloakTokenParsed | undefined>();
  const [roles, setRoles] = useState<string[]>([]);

  useEffect(() => {
    if (!initialized) {
      keycloak.init({
        onLoad: 'login-required',
        silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`
      })
        .then(auth => {
          setAuthenticated(auth);
          setToken(keycloak.token);
          setTokenParsed(keycloak.tokenParsed ?? undefined);
          setInitialized(true);

          // 👇 Captura de roles
          const parsed = keycloak.tokenParsed;
          const realmRoles = parsed?.realm_access?.roles || [];
          setRoles(realmRoles);
        })
        .catch(error => {
          console.error("Erro na inicialização do Keycloak:", error);
          setToken(undefined);
          setTokenParsed(undefined);
          setAuthenticated(false);
          setRoles([]);
        });
    }
  }, [initialized]);

  const login = useCallback(() => {
    if (initialized && !authenticated && typeof keycloak.login === "function") {
      keycloak.login();
    } else {
      console.warn("Tentativa de login antes da inicialização do Keycloak ou já autenticado.");
    }
  }, [initialized, authenticated]); 
  return (
    <AuthContext.Provider value={{ initialized, authenticated, isLoadingAuth: !initialized, keycloak, login, token, tokenParsed, roles }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);