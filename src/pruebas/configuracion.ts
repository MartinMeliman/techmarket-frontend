/* Carga los matchers de jest-dom (toBeInTheDocument, toBeDisabled,
   toHaveClass...) y limpia el DOM después de cada prueba, para que
   una prueba no vea lo que montó la anterior. */
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});
