import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Precio from "./Precio";

/* =========================================================
   PRUEBAS DEL ÁTOMO Precio
   Renderizado condicional y cálculo: el descuento solo
   aparece cuando existe precio anterior y es mayor.
   ========================================================= */

describe("Precio", () => {
  it("muestra solo el precio cuando no hay precio anterior", () => {
    render(<Precio valor={100000} />);
    expect(screen.getByText("$100.000")).toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it("calcula y muestra el porcentaje de descuento", () => {
    render(<Precio valor={80000} valorAnterior={100000} />);
    expect(screen.getByText("-20%")).toBeInTheDocument();
    expect(screen.getByText("$100.000")).toBeInTheDocument();
  });

  it("no muestra descuento si el precio anterior es menor o igual", () => {
    render(<Precio valor={100000} valorAnterior={90000} />);
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });
});
