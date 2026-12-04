import FormularioRegistro from "../componentes/organismos/FormularioRegistro";

/* =========================================================
   PÁGINA: Registro
   Las páginas son el último nivel de Atomic Design: ubican
   los organismos dentro de la pantalla. Toda la lógica del
   formulario vive en el organismo, no aquí.
   ========================================================= */

export default function Registro() {
  return (
    <div className="container py-5" style={{ maxWidth: "44rem" }}>
      <FormularioRegistro />
    </div>
  );
}
