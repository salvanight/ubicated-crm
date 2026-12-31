import React from "react";
export const metadata = { title: "Ubicated™ CRM — Seguimiento Comercial & Pipeline", description: "CRM conectado nativamente a Agente Comercial 24/7 para dar seguimiento a prospectos, propuestas comerciales y cierre de operaciones." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body style={{ margin: 0, background: "#0d0d0f", color: "#f4f4f5", fontFamily: "system-ui, sans-serif" }}>{children}</body></html>;
}
