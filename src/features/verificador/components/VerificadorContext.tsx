import { useState, type ReactNode } from "react";
import type { VerificacionItem, VerificacionStatus, VerificacionResultado } from "../types";
import { VerificadorContext } from "./useVerificador";

export function VerificadorProvider({ children }: { children: ReactNode }) {
  const [historial, setHistorial] = useState<VerificacionItem[]>([]);

  const agregarVerificacion = (texto: string, resultado: VerificacionResultado) => {
    const status: VerificacionStatus =
      resultado === "verdadero" ? "success" : "warning";

    const nuevo: VerificacionItem = {
      id: Date.now(),
      status,
      texto,
      fecha: "Justo ahora",
    };

    setHistorial((prev) => [nuevo, ...prev]);
  };

  return (
    <VerificadorContext.Provider value={{ historial, agregarVerificacion }}>
      {children}
    </VerificadorContext.Provider>
  );
}
