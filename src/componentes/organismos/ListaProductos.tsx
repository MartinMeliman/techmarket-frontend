import type { Producto } from "../../types/Producto";
import CardProducto from "../moleculas/CardProducto";

/* =========================================================
   ORGANISMO: ListaProductos
   Toma un arreglo de productos y dibuja una CardProducto por
   cada uno. Aquí se ve la reutilización: una sola molécula
   sirve para los ocho productos del catálogo.
   ========================================================= */

interface ListaProductosProps {
  productos: Producto[];
  onAgregar?: (producto: Producto) => void;
}

export default function ListaProductos({ productos, onAgregar }: ListaProductosProps) {
  // Caso vacío: nunca dejamos la pantalla en blanco sin explicación
  if (productos.length === 0) {
    return (
      <div className="alert alert-light border text-center my-4">
        No hay productos en esta categoría todavía.
      </div>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
      {productos.map((producto) => (
        // key le permite a React saber qué tarjeta es cuál al actualizar
        <div className="col" key={producto.id}>
          <CardProducto producto={producto} onAgregar={onAgregar} />
        </div>
      ))}
    </div>
  );
}
