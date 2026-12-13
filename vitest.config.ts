/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/* =========================================================
   Configuración de las pruebas unitarias del frontend.

   El entorno es jsdom: un navegador simulado en memoria, para
   que los componentes se puedan montar y consultar sin abrir
   una ventana real.
   ========================================================= */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/pruebas/configuracion.ts"],
    include: ["src/**/*.prueba.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["src/componentes/**", "src/utilidades/**"],
    },
  },
});
