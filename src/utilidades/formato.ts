/* =========================================================
   Utilidades de formato
   Funciones puras, sin relación con React. Viven en su propio
   archivo para que los módulos de componentes exporten solo
   componentes, que es lo que espera la recarga en caliente de Vite.
   ========================================================= */

/** Convierte 534990 en "$534.990" usando el formato chileno. */
export function formatearPeso(valor: number): string {
  return valor.toLocaleString("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  });
}
