/* =========================================================
   ÁTOMO: Precio
   Da formato de peso chileno y, si existe precio anterior,
   lo muestra tachado junto al descuento.
   ========================================================= */

import { formatearPeso } from "../../utilidades/formato";

interface PrecioProps {
  valor: number;
  valorAnterior?: number;
  grande?: boolean;
}

export default function Precio({ valor, valorAnterior, grande = false }: PrecioProps) {
  // Solo calculamos el descuento si hay precio anterior y es mayor
  const hayDescuento = valorAnterior !== undefined && valorAnterior > valor;
  const porcentaje = hayDescuento
    ? Math.round(((valorAnterior - valor) / valorAnterior) * 100)
    : 0;

  return (
    <div>
      {hayDescuento && (
        <span className="text-decoration-line-through text-secondary small me-2">
          {formatearPeso(valorAnterior)}
        </span>
      )}

      {hayDescuento && (
        <span className="badge text-bg-danger align-middle">-{porcentaje}%</span>
      )}

      <div className={grande ? "fs-2 fw-bold text-primary" : "fs-5 fw-bold text-primary"}>
        {formatearPeso(valor)}
      </div>
    </div>
  );
}
