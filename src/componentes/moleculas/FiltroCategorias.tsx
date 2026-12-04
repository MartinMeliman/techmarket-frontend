import type { Categoria } from "../../types/Producto";
import { NOMBRE_CATEGORIA, CATEGORIAS } from "../../types/Producto";

/* =========================================================
   MOLÉCULA: FiltroCategorias
   Grupo de botones que informa al padre qué categoría se eligió.
   No filtra nada por sí mismo: solo avisa mediante onSeleccionar.
   ========================================================= */

interface FiltroCategoriasProps {
  seleccionada: Categoria | "todas";
  onSeleccionar: (categoria: Categoria | "todas") => void;
}

export default function FiltroCategorias({
  seleccionada,
  onSeleccionar,
}: FiltroCategoriasProps) {
  const opciones: { valor: Categoria | "todas"; etiqueta: string }[] = [
    { valor: "todas", etiqueta: "Todas" },
    ...CATEGORIAS.map((c) => ({ valor: c, etiqueta: NOMBRE_CATEGORIA[c] })),
  ];

  return (
    <div
      className="d-flex flex-wrap gap-2 mb-4"
      role="group"
      aria-label="Filtro por categoría"
    >
      {opciones.map((opcion) => (
        <button
          key={opcion.valor}
          type="button"
          className={
            seleccionada === opcion.valor
              ? "btn btn-primary btn-sm rounded-pill px-3"
              : "btn btn-outline-secondary btn-sm rounded-pill px-3"
          }
          aria-pressed={seleccionada === opcion.valor}
          onClick={() => onSeleccionar(opcion.valor)}
        >
          {opcion.etiqueta}
        </button>
      ))}
    </div>
  );
}
