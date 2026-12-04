import type { EstadoProducto } from "../../types/Producto";

/* =========================================================
   ÁTOMO: Etiqueta
   Muestra el estado del producto como una insignia de color.

   Los valores llegan en mayúsculas porque así los define el
   enum EstadoProducto del backend.
   ========================================================= */

interface EtiquetaProps {
  estado: EstadoProducto;
}

export default function Etiqueta({ estado }: EtiquetaProps) {
  const configuracion: Record<EstadoProducto, { texto: string; clase: string }> = {
    DISPONIBLE: { texto: "Disponible", clase: "text-bg-success" },
    ULTIMAS_UNIDADES: { texto: "Últimas unidades", clase: "text-bg-warning" },
    AGOTADO: { texto: "Sin stock", clase: "text-bg-secondary" },
  };

  const { texto, clase } = configuracion[estado];

  return <span className={`badge rounded-pill ${clase}`}>{texto}</span>;
}
