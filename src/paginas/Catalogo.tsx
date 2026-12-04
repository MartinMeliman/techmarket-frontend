import { useEffect, useState } from "react";
import type { Categoria, Producto } from "../types/Producto";
import { listarProductos } from "../servicios/productoServicio";
import { ErrorApi } from "../servicios/api";
import FiltroCategorias from "../componentes/moleculas/FiltroCategorias";
import ListaProductos from "../componentes/organismos/ListaProductos";

/* =========================================================
   PÁGINA: Catálogo

   Desde la EP3 los productos ya no vienen de un archivo del
   proyecto: se piden al backend con GET /api/productos.

   useEffect ejecuta la carga una sola vez, cuando el componente
   aparece en pantalla. El arreglo vacío del final es lo que
   evita que se repita en cada render.
   ========================================================= */

interface CatalogoProps {
  onAgregar: (producto: Producto) => void;
}

export default function Catalogo({ onAgregar }: CatalogoProps) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [categoria, setCategoria] = useState<Categoria | "todas">("todas");

  useEffect(() => {
    let cancelado = false;

    async function cargar() {
      try {
        const datos = await listarProductos();
        if (!cancelado) {
          setProductos(datos);
          setError("");
        }
      } catch (e) {
        if (!cancelado) {
          setError(
            e instanceof ErrorApi
              ? e.message
              : "No se pudo cargar el catálogo."
          );
        }
      } finally {
        if (!cancelado) setCargando(false);
      }
    }

    cargar();

    // Si el usuario cambia de página antes de que llegue la respuesta,
    // se evita actualizar el estado de un componente ya desmontado.
    return () => {
      cancelado = true;
    };
  }, []);

  // El filtro se aplica en el navegador sobre lo ya descargado,
  // así cambiar de categoría es inmediato y no vuelve a pedir datos.
  const visibles =
    categoria === "todas"
      ? productos
      : productos.filter((producto) => producto.categoria === categoria);

  return (
    <div className="container py-5">
      <h1 className="h2">Catálogo</h1>

      {cargando ? (
        <p className="text-secondary">Cargando el catálogo…</p>
      ) : (
        <p className="text-secondary">
          {visibles.length} de {productos.length} productos disponibles.
        </p>
      )}

      <hr className="mb-4" />

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {cargando && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando…</span>
          </div>
        </div>
      )}

      {!cargando && !error && (
        <>
          <FiltroCategorias seleccionada={categoria} onSeleccionar={setCategoria} />
          <ListaProductos productos={visibles} onAgregar={onAgregar} />
        </>
      )}
    </div>
  );
}
