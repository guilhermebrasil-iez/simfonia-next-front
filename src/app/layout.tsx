import './globals.css';
import { ReactNode } from 'react';
import { AuthProvider } from '../context/AuthContext';
import ClientLayout from '@/components/ClientLayout';
import ptBR from 'antd/es/locale/pt_BR';
import 'dayjs/locale/pt-br';
import { ConfigProvider } from 'antd';

export const metadata = {
  title: 'SkyWatch',
  description: 'Next.js + Keycloak',
  icon: {
    icon: './icon.png',
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body>
        <ConfigProvider locale={ptBR}>
          <AuthProvider>
            <ClientLayout>
              {children}
            </ClientLayout>
          </AuthProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}