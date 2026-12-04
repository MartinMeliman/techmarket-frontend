import { Link } from "react-router-dom";

/* =========================================================
   ÁTOMO: BotonEnlace
   Es el elemento que da acceso al detalle de un producto.

   Por dentro es un Link de React Router, para navegar sin
   recargar la página, pero se ve como un botón de Bootstrap.
   Separarlo de Boton tiene sentido porque uno ejecuta una
   función y el otro cambia de ruta.
   ========================================================= */

interface BotonEnlaceProps {
  texto: string;
  destino: string;
  variante?: "primario" | "secundario" | "acento";
  anchoCompleto?: boolean;
}

export default function BotonEnlace({
  texto,
  destino,
  variante = "primario",
  anchoCompleto = false,
}: BotonEnlaceProps) {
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
    <Link to={destino} className={clases}>
      {texto}
    </Link>
  );
}
