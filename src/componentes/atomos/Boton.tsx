/* =========================================================
   ÁTOMO: Boton
   El elemento más pequeño reutilizable de la interfaz.
   No sabe nada del negocio: solo recibe props y se dibuja.
   ========================================================= */

/** Props que recibe el botón desde el componente padre. */
interface BotonProps {
  texto: string;
  variante?: "primario" | "secundario" | "acento";
  tipo?: "button" | "submit" | "reset";
  anchoCompleto?: boolean;
  deshabilitado?: boolean;
  onClick?: () => void;
}

export default function Boton({
  texto,
  variante = "primario",
  tipo = "button",
  anchoCompleto = false,
  deshabilitado = false,
  onClick,
}: BotonProps) {
  // Cada variante se traduce a una clase de Bootstrap
  const clasesPorVariante: Record<string, string> = {
    primario: "btn-primary",
    secundario: "btn-outline-primary",
    acento: "btn-warning",
  };

  const clases = [
    "btn",
    clasesPorVariante[variante],
    anchoCompleto ? "w-100" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={tipo}
      className={clases}
      onClick={onClick}
      disabled={deshabilitado}
    >
      {texto}
    </button>
  );
}
