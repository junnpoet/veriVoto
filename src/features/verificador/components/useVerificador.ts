import { createContext, useContext } from "react";
import type { VerificacionItem, VerificacionResultado } from "../types";

export interface VerificadorContextProps {
  historial: VerificacionItem[];
  agregarVerificacion: (texto: string, resultado: VerificacionResultado) => void;
}

export const VerificadorContext = createContext<VerificadorContextProps | undefined>(undefined);

export function useVerificador() {
  const context = useContext(VerificadorContext);
  if (!context) {
    throw new Error("useVerificador debe usarse dentro de <VerificadorProvider>");
  }
  return context;
}
