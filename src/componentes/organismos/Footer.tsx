import { Link } from "react-router-dom";

/* =========================================================
   ORGANISMO: Footer
   Pie informativo común a todas las páginas.
   ========================================================= */

/* Se calcula una sola vez al cargar el módulo, no en cada renderizado:
   leer la fecha es una operación impura y React espera que el cuerpo
   del componente dé siempre el mismo resultado con las mismas props. */
const anio = new Date().getFullYear();

export default function Footer() {

  return (
    /* data-bs-theme="dark" le avisa a Bootstrap que esta zona tiene fondo
       oscuro, para que los colores de texto atenuado se calculen en claro
       y no en gris oscuro, que sobre negro resultaba ilegible. */
    <footer className="bg-dark text-light mt-5" data-bs-theme="dark">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <p className="h5 fw-bold mb-2">
              Tech<span className="text-warning">Market</span>
            </p>
            <p className="small text-secondary-emphasis mb-1">
              Tecnología confiable, entregada a tu puerta.
            </p>
            <p className="small text-secondary-emphasis mb-0">
              Av. Providencia 1234, Santiago · +56 2 2345 6789
            </p>
          </div>

          <div className="col-6 col-md-3">
            <h2 className="h6 mb-3">Comprar</h2>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link className="link-light text-decoration-none" to="/catalogo">
                  Catálogo completo
                </Link>
              </li>
              <li className="mb-2">
                <Link className="link-light text-decoration-none" to="/producto/1">
                  Producto destacado
                </Link>
              </li>
              <li>
                <Link className="link-light text-decoration-none" to="/registro">
                  Crear una cuenta
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h2 className="h6 mb-3">Ayuda</h2>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link className="link-light text-decoration-none" to="/contacto">
                  Contacto
                </Link>
              </li>
              <li className="mb-2">
                <Link className="link-light text-decoration-none" to="/contacto">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link className="link-light text-decoration-none" to="/login">
                  Estado de mi pedido
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-2">
            <h2 className="h6 mb-3">Legal</h2>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link className="link-light text-decoration-none" to="/contacto">
                  Términos
                </Link>
              </li>
              <li>
                <Link className="link-light text-decoration-none" to="/contacto">
                  Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-top border-secondary">
        <p className="container py-3 mb-0 small text-center text-secondary-emphasis">
          © {anio} TechMarket. Proyecto académico Duoc UC · DSY1104 Desarrollo Fullstack II.
        </p>
      </div>
    </footer>
  );
}
