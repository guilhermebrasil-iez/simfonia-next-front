'use client';

import keycloak from '@/libs/Keycloak';
import { ReactNode, useEffect, useState } from 'react';

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    keycloak.init({ onLoad: 'login-required' }).then(auth => {
      setIsAuthenticated(auth);
    });
  }, []);

  if (!isAuthenticated) {
    return <p>Carregando autenticação...</p>;
  }

  return <>{children}</>;
}
