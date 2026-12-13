import { describe, it, expect } from "vitest";
import { formatearPeso } from "./formato";

/* =========================================================
   PRUEBAS DE LÓGICA PURA
   formatearPeso no dibuja nada: recibe un número y devuelve
   un texto. Es el caso más simple de prueba unitaria y sirve
   para explicar el concepto: una entrada conocida tiene que
   producir siempre la misma salida.
   ========================================================= */

describe("formatearPeso", () => {
  it("da formato de peso chileno a un valor normal", () => {
    expect(formatearPeso(534990)).toBe("$534.990");
  });

  it("no muestra decimales", () => {
    expect(formatearPeso(19990.6)).toBe("$19.991");
  });

  it("maneja el cero sin romperse", () => {
    expect(formatearPeso(0)).toBe("$0");
  });
});
