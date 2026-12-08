import Input from "../atomos/Input";

/* =========================================================
   MOLÉCULA: CampoFormulario
   Combina una etiqueta, el átomo Input y el mensaje de error.

   Es una molécula porque junta varios elementos que, actuando
   en conjunto, cumplen una función: pedir un dato al usuario
   y avisarle si lo escribió mal.
   ========================================================= */

interface Props {
  etiqueta: string;
  tipo: string;
  nombre: string;
  valor: string;                          // Recibe el valor del campo
  alCambiar: (valor: string) => void;     // Recibe la función que actualiza el valor
  marcador?: string;
  autocompletar?: string;
  sugerencias?: string[];
  error?: string;
}

function CampoFormulario({
  etiqueta,
  tipo,
  nombre,
  valor,
  alCambiar,
  marcador,
  autocompletar,
  sugerencias,
  error,
}: Props) {
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold" htmlFor={nombre}>
        {etiqueta}
      </label>

      <Input
        tipo={tipo}
        nombre={nombre}
        valor={valor}
        alCambiar={alCambiar}
        marcador={marcador}
        autocompletar={autocompletar}
        sugerencias={sugerencias}
        invalido={error ? true : false}
        describePor={error ? `${nombre}-error` : undefined}
      />

      {error && (
        <div id={`${nombre}-error`} className="invalid-feedback d-block" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}

export default CampoFormulario;
