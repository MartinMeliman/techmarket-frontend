import { useState } from "react";
import type { Categoria, Producto, ProductoFormulario } from "../../types/Producto";
import { CATEGORIAS, NOMBRE_CATEGORIA } from "../../types/Producto";
import CampoFormulario from "../moleculas/CampoFormulario";
import Boton from "../atomos/Boton";

/* =========================================================
   ORGANISMO: FormularioProducto

   Sirve para las dos operaciones de escritura del CRUD: si recibe
   un producto, lo edita; si no recibe ninguno, crea uno nuevo.

   Reutiliza la misma molécula CampoFormulario que los formularios
   de registro, login y contacto.
   ========================================================= */

const VACIO: ProductoFormulario = {
  titulo: "",
  descripcion: "",
  precio: 0,
  precioAnterior: null,
  categoria: "NOTEBOOKS",
  marca: "",
  anio: new Date().getFullYear(),
  imagen: "/img/notebook-vertex.svg",
  stock: 0,
  specs: [],
};

/* Marcas que ya existen en el catálogo. Se ofrecen como sugerencias en
   el campo Marca, para que el mismo fabricante no quede escrito de dos
   formas distintas. No restringen: se puede escribir cualquier otra. */
const MARCAS_CONOCIDAS = [
  "Vertex",
  "Atlas",
  "Nova",
  "Pulse",
  "PlayBox",
  "Grip",
  "Forge",
  "Clarity",
];

/** Pasa un producto existente a la forma que usa el formulario. */
function desdeProducto(p: Producto): ProductoFormulario {
  return {
    titulo: p.titulo,
    descripcion: p.descripcion,
    precio: p.precio,
    precioAnterior: p.precioAnterior ?? null,
    categoria: p.categoria,
    marca: p.marca,
    anio: p.anio,
    imagen: p.imagen,
    stock: p.stock,
    specs: p.specs,
  };
}

interface FormularioProductoProps {
  producto?: Producto | null;
  guardando: boolean;
  onGuardar: (datos: ProductoFormulario) => void;
  onCancelar: () => void;
}

export default function FormularioProducto({
  producto,
  guardando,
  onGuardar,
  onCancelar,
}: FormularioProductoProps) {
  /* Los campos se inicializan directamente desde el producto recibido,
     no con un efecto que los corrija después. Para que esto funcione al
     pasar de un producto a otro, AdminProductos le da al formulario una
     propiedad key distinta por producto, y React lo vuelve a montar. */
  const [datos, setDatos] = useState<ProductoFormulario>(() =>
    producto ? desdeProducto(producto) : VACIO,
  );
  const [specsTexto, setSpecsTexto] = useState(() =>
    producto ? producto.specs.join("\n") : "",
  );
  const [error, setError] = useState("");

  function actualizar<K extends keyof ProductoFormulario>(
    campo: K,
    valor: ProductoFormulario[K]
  ) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
  }

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (datos.titulo.trim() === "") {
      setError("El título es obligatorio.");
      return;
    }
    if (datos.descripcion.trim().length < 10) {
      setError("La descripción debe tener al menos 10 caracteres.");
      return;
    }
    if (datos.precio <= 0) {
      setError("El precio debe ser mayor que cero.");
      return;
    }
    if (datos.marca.trim() === "") {
      setError("La marca es obligatoria.");
      return;
    }
    if (datos.stock < 0) {
      setError("El stock no puede ser negativo.");
      return;
    }

    setError("");

    // Cada línea del área de texto se convierte en una especificación.
    const specs = specsTexto
      .split("\n")
      .map((linea) => linea.trim())
      .filter((linea) => linea !== "");

    onGuardar({
      ...datos,
      titulo: datos.titulo.trim(),
      descripcion: datos.descripcion.trim(),
      marca: datos.marca.trim(),
      // Un precio anterior en cero equivale a no estar en oferta.
      precioAnterior: datos.precioAnterior ? datos.precioAnterior : null,
      specs,
    });
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body p-4">
        <h2 className="h5 mb-3">
          {producto ? `Editando: ${producto.titulo}` : "Agregar un producto nuevo"}
        </h2>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={enviar} noValidate>
          <CampoFormulario
            etiqueta="Título"
            tipo="text"
            nombre="titulo-producto"
            valor={datos.titulo}
            alCambiar={(v) => actualizar("titulo", v)}
            marcador="Ej: Notebook Vertex 14 Ryzen 5"
          />

          <div className="mb-3">
            <label htmlFor="descripcion-producto" className="form-label fw-semibold">
              Descripción
            </label>
            <textarea
              id="descripcion-producto"
              className="form-control"
              rows={3}
              value={datos.descripcion}
              onChange={(e) => actualizar("descripcion", e.target.value)}
              placeholder="Describe el producto"
            />
          </div>

          <div className="row">
            <div className="col-12 col-md-4">
              <CampoFormulario
                etiqueta="Precio"
                tipo="text"
                nombre="precio-producto"
                valor={String(datos.precio)}
                alCambiar={(v) => actualizar("precio", Number(v) || 0)}
                marcador="534990"
              />
            </div>
            <div className="col-12 col-md-4">
              <CampoFormulario
                etiqueta="Precio anterior (opcional)"
                tipo="text"
                nombre="precio-anterior-producto"
                valor={datos.precioAnterior ? String(datos.precioAnterior) : ""}
                alCambiar={(v) => actualizar("precioAnterior", Number(v) || null)}
                marcador="629990"
              />
            </div>
            <div className="col-12 col-md-4">
              <CampoFormulario
                etiqueta="Stock"
                tipo="text"
                nombre="stock-producto"
                valor={String(datos.stock)}
                alCambiar={(v) => actualizar("stock", Number(v) || 0)}
                marcador="12"
              />
            </div>
          </div>

          <div className="row">
            <div className="col-12 col-md-4">
              <div className="mb-3">
                <label htmlFor="categoria-producto" className="form-label fw-semibold">
                  Categoría
                </label>
                <select
                  id="categoria-producto"
                  className="form-select"
                  value={datos.categoria}
                  onChange={(e) => actualizar("categoria", e.target.value as Categoria)}
                >
                  {CATEGORIAS.map((c) => (
                    <option key={c} value={c}>
                      {NOMBRE_CATEGORIA[c]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <CampoFormulario
                etiqueta="Marca"
                tipo="text"
                nombre="marca-producto"
                valor={datos.marca}
                alCambiar={(v) => actualizar("marca", v)}
                marcador="Vertex"
                sugerencias={MARCAS_CONOCIDAS}
              />
            </div>
            <div className="col-12 col-md-4">
              <CampoFormulario
                etiqueta="Año del modelo"
                tipo="text"
                nombre="anio-producto"
                valor={String(datos.anio)}
                alCambiar={(v) => actualizar("anio", Number(v) || 2024)}
                marcador="2024"
              />
            </div>
          </div>

          <CampoFormulario
            etiqueta="Ruta de la imagen"
            tipo="text"
            nombre="imagen-producto"
            valor={datos.imagen}
            alCambiar={(v) => actualizar("imagen", v)}
            marcador="/img/notebook-vertex.svg"
          />

          <div className="mb-3">
            <label htmlFor="specs-producto" className="form-label fw-semibold">
              Especificaciones técnicas
            </label>
            <textarea
              id="specs-producto"
              className="form-control"
              rows={5}
              value={specsTexto}
              onChange={(e) => setSpecsTexto(e.target.value)}
              placeholder="Una especificación por línea"
            />
            <small className="text-secondary">Escribe una por línea.</small>
          </div>

          <div className="alert alert-light border small">
            El estado del producto lo calcula el backend a partir del stock:
            sin unidades queda agotado, con tres o menos aparece como últimas
            unidades.
          </div>

          <div className="d-flex gap-2">
            <Boton
              texto={guardando ? "Guardando…" : producto ? "Guardar cambios" : "Crear producto"}
              tipo="submit"
              variante="acento"
              deshabilitado={guardando}
            />
            <Boton
              texto="Cancelar"
              variante="secundario"
              onClick={onCancelar}
              deshabilitado={guardando}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
