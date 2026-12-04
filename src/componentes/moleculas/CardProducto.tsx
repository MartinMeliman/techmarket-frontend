import { Link } from "react-router-dom";
import type { Producto } from "../../types/Producto";
import { NOMBRE_CATEGORIA } from "../../types/Producto";
import Boton from "../atomos/Boton";
import BotonEnlace from "../atomos/BotonEnlace";
import Etiqueta from "../atomos/Etiqueta";
import Precio from "../atomos/Precio";

/* =========================================================
   MOLÉCULA: CardProducto
   Combina cuatro átomos (Etiqueta, Precio, BotonEnlace y Boton)
   para formar una unidad con sentido propio.

   Es el componente reutilizable del proyecto: la misma Card
   muestra cualquier producto, porque los datos llegan por props.
   No existe una tarjeta distinta por producto.
   ========================================================= */

interface CardProductoProps {
  producto: Producto;
  onAgregar?: (producto: Producto) => void;
}

export default function CardProducto({ producto, onAgregar }: CardProductoProps) {
  const agotado = producto.estado === "AGOTADO";

  return (
    /* <article> porque cada tarjeta es contenido autónomo: tiene
       sentido completo por sí sola, fuera del listado que la rodea. */
    <article className="card h-100 shadow-sm">
      <Link to={`/producto/${producto.id}`}>
        <img
          src={producto.imagen}
          className="card-img-top"
          alt={producto.titulo}
          style={{ aspectRatio: "4 / 3", objectFit: "cover" }}
        />
      </Link>

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <Etiqueta estado={producto.estado} />
          <span className="badge text-bg-light border text-secondary">
            {producto.anio}
          </span>
        </div>

        <h3 className="card-title h6 mb-1">
          <Link
            to={`/producto/${producto.id}`}
            className="text-decoration-none text-body"
          >
            {producto.titulo}
          </Link>
        </h3>

        <p className="card-text small text-secondary mb-1">
          {NOMBRE_CATEGORIA[producto.categoria]} · {producto.marca}
        </p>

        <p className="card-text small text-secondary">{producto.specs[0]}</p>

        <div className="mt-auto">
          <div className="mb-3">
            <Precio
              valor={producto.precio}
              valorAnterior={producto.precioAnterior ?? undefined}
            />
          </div>

          <div className="d-grid gap-2">
            {/* Elemento para acceder al detalle: usa Link, ruta
                dinámica y el identificador del producto. */}
            <BotonEnlace
              texto="Ver detalle"
              destino={`/producto/${producto.id}`}
              variante="primario"
              anchoCompleto
            />

            <Boton
              texto={agotado ? "Sin stock" : "Agregar al carrito"}
              variante="acento"
              anchoCompleto
              deshabilitado={agotado}
              onClick={() => onAgregar?.(producto)}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
