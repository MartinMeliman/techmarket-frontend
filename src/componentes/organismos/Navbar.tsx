import { Link, NavLink, useNavigate } from "react-router-dom";
import { usarAuth } from "../../contexto/usarAuth";

/* =========================================================
   ORGANISMO: Navbar

   Desde la EP3 muestra quién inició sesión. Lee esa información
   del contexto de autenticación, no de props, porque la sesión
   la necesitan varios componentes repartidos por la aplicación.

   El enlace al panel de administración solo aparece si el usuario
   tiene rol ADMIN.
   ========================================================= */

interface NavbarProps {
  cantidadCarrito: number;
}

export default function Navbar({ cantidadCarrito }: NavbarProps) {
  const { usuario, autenticado, esAdmin, cerrarSesion } = usarAuth();
  const navegar = useNavigate();

  const claseEnlace = ({ isActive }: { isActive: boolean }) =>
    isActive ? "nav-link active fw-semibold" : "nav-link";

  function salir() {
    cerrarSesion();
    navegar("/", { replace: true });
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Tech<span className="text-primary">Market</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir el menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className={claseEnlace} to="/" end>
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={claseEnlace} to="/catalogo">
                Catálogo
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={claseEnlace} to="/contacto">
                Contacto
              </NavLink>
            </li>

            {/* Solo visible para administradores */}
            {esAdmin && (
              <li className="nav-item">
                <NavLink className={claseEnlace} to="/admin/productos">
                  Administrar
                </NavLink>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2 flex-wrap">
            <span className="badge text-bg-light border">
              Carrito ({cantidadCarrito})
            </span>

            {autenticado ? (
              <>
                <span className="small text-secondary">
                  {usuario?.nombre}
                  {esAdmin && (
                    <span className="badge text-bg-primary ms-2">ADMIN</span>
                  )}
                </span>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={salir}
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-primary btn-sm" to="/login">
                  Ingresar
                </Link>
                <Link className="btn btn-primary btn-sm" to="/registro">
                  Crear cuenta
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
