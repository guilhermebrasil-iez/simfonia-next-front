"use client";

import AuthProvider from "./AuthProvider";

export default function AuthGuard({children}: {children: React.ReactNode}) {
  return <AuthProvider>{children}</AuthProvider>;
}