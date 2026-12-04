/* =========================================================
   ÁTOMO: Input
   El elemento más pequeño de un formulario: solo el campo.

   No trae etiqueta ni mensaje de error. Es un componente
   controlado: el valor llega por props y, cuando el usuario
   escribe, avisa al padre mediante alCambiar.
   ========================================================= */

interface Props {
  tipo: string;
  nombre: string;
  valor: string;                          // Valor actual del campo
  alCambiar: (valor: string) => void;     // Función que actualiza el valor
  marcador?: string;
  autocompletar?: string;
  invalido?: boolean;
  describePor?: string;
}

function Input({
  tipo,
  nombre,
  valor,
  alCambiar,
  marcador,
  autocompletar,
  invalido = false,
  describePor,
}: Props) {
  return (
    <input
      id={nombre}
      name={nombre}
      type={tipo}
      className={invalido ? "form-control is-invalid" : "form-control"}
      value={valor}
      placeholder={marcador}
      autoComplete={autocompletar}
      aria-invalid={invalido}
      aria-describedby={describePor}
      onChange={(e) => alCambiar(e.target.value)}
    />
  );
}

export default Input;
