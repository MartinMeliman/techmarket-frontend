import FormularioLogin from "../componentes/organismos/FormularioLogin";

/* =========================================================
   PÁGINA: Login
   Solo ubica el organismo en la pantalla.
   ========================================================= */

export default function Login() {
  return (
    <div className="container py-5" style={{ maxWidth: "30rem" }}>
      <FormularioLogin />
    </div>
  );
}
