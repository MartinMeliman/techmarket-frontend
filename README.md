# TechMarket — Frontend

Sitio web de la tienda en línea **TechMarket**, desarrollado como caso
transversal de la asignatura **DSY1104 Desarrollo Fullstack II**, Escuela de
Informática y Telecomunicaciones, Duoc UC.

Construido con React, Vite, TypeScript, Bootstrap y React Router, organizado
según el patrón **Atomic Design**.

El backend de este proyecto vive en un repositorio aparte:
<https://github.com/MartinMeliman/techmarket-backend>

> **¿Problemas para ejecutarlo?** En `documentacion/TechMarket_Demostracion.mp4`
> hay una grabación de 37 segundos con el sistema funcionando de principio a
> fin: catálogo, filtros, detalle, inicio de sesión y panel de administración.
> Los pasos de ejecución están en `COMO-EJECUTAR.pdf`.

## Integrantes

- Martín Meliman
- Ignacio Lapierre
- Simón Ramírez

## Requisito previo: el backend

Este sitio **no funciona solo**. Los productos, los usuarios y las consultas
de contacto salen de la API de Spring Boot, así que primero hay que dejar el
backend corriendo en <http://localhost:8082>.

Si el backend corriera en otro puerto, se ajusta el archivo `.env`:

```
VITE_API_URL=http://localhost:8082/api
```

## Cómo ejecutarlo

Necesita Node.js 22. La primera orden solo hace falta la primera vez.

```bash
npm install
npm run dev
```

Queda disponible en <http://localhost:5173>.

## Cuentas de prueba

| Correo | Contraseña | Rol |
|---|---|---|
| `admin@techmarket.cl` | `admin1234` | ADMIN |
| `cliente@techmarket.cl` | `cliente1234` | CLIENTE |

## Estructura del proyecto

```
src/
├── componentes/
│   ├── atomos/            Elementos mínimos reutilizables
│   │   ├── Boton.tsx
│   │   ├── BotonEnlace.tsx
│   │   ├── Etiqueta.tsx
│   │   ├── Input.tsx
│   │   └── Precio.tsx
│   ├── moleculas/         Combinaciones de átomos
│   │   ├── CampoFormulario.tsx
│   │   ├── CardProducto.tsx
│   │   └── FiltroCategorias.tsx
│   └── organismos/        Secciones completas de la interfaz
│       ├── Footer.tsx
│       ├── FormularioContacto.tsx
│       ├── FormularioLogin.tsx
│       ├── FormularioProducto.tsx
│       ├── FormularioRegistro.tsx
│       ├── ListaProductos.tsx
│       ├── Navbar.tsx
│       └── RutaProtegida.tsx
├── paginas/               Pantallas finales
│   ├── AdminProductos.tsx
│   ├── Catalogo.tsx
│   ├── Contacto.tsx
│   ├── DetalleProducto.tsx
│   ├── Inicio.tsx
│   ├── Login.tsx
│   └── Registro.tsx
├── contexto/
│   └── AuthProvider.tsx   Sesión del usuario, compartida por toda la app
├── servicios/
│   └── api.ts             Capa única de acceso a la API
├── types/
│   └── Producto.ts        Interfaces de TypeScript
├── App.tsx                Definición de las rutas
├── main.tsx               Punto de entrada
└── index.css              Estilos de marca sobre Bootstrap
```

## Rutas

| Dirección | Página | Observación |
|---|---|---|
| `/` | Inicio | Portada con ofertas |
| `/catalogo` | Catálogo | Filtro por categoría con `useState` |
| `/producto/:id` | DetalleProducto | **Ruta dinámica**, leída con `useParams()` |
| `/registro` | Registro | Formulario validado |
| `/login` | Login | Inicio de sesión |
| `/contacto` | Contacto | Consultas y preguntas frecuentes |
| `/admin/productos` | AdminProductos | **Solo rol ADMIN**, CRUD de productos |
| cualquier otra | No encontrada | Ruta comodín `*` |

## Estructura y etiquetado HTML

El sitio usa el etiquetado semántico de HTML5 en lugar de `<div>` genéricos:

- `<header>` envuelve la cabecera del sitio, en `App.tsx`.
- `<nav>` en `Navbar.tsx` y en la ruta de migas de `DetalleProducto.tsx`.
- `<main>` delimita el contenido principal de cada página, en `App.tsx`.
- `<section>` separa los bloques temáticos de `Inicio.tsx` y del detalle.
- `<article>` en `CardProducto.tsx`, porque cada tarjeta es contenido
  autónomo que tiene sentido por sí solo.
- `<footer>` en `Footer.tsx`.

Los estilos propios están en una hoja externa, `src/index.css`, aplicada
sobre Bootstrap. Ningún componente lleva estilos escritos en línea.

## Validación de formularios

Los cuatro formularios (registro, inicio de sesión, contacto y creación de
productos) validan en el navegador antes de enviar nada al servidor:
comprueban campos obligatorios, formato de correo, largo mínimo de la
contraseña y que ambas contraseñas coincidan. Cada campo muestra su propio
mensaje de error bajo la casilla correspondiente, y el error desaparece en
cuanto el usuario corrige el dato.

Esa validación es una ayuda para el usuario, no una medida de seguridad: el
backend vuelve a validar todo con Bean Validation, porque las comprobaciones
del navegador se pueden saltar.

## Sesión

Al iniciar sesión, el backend devuelve un **token JWT**. El frontend lo
guarda en `localStorage` junto con los datos básicos del usuario y lo
adjunta en la cabecera `Authorization` de cada petición protegida.

Como `localStorage` persiste en el navegador, la sesión sobrevive a una
recarga de la página y al cierre de la pestaña. Al volver a abrir el sitio,
`AuthProvider` llama a `GET /api/auth/perfil` para comprobar que el token
siga vigente; si venció, cierra la sesión en silencio.

## Responsividad

Medido en tres anchos, sin desplazamiento horizontal en ninguno:

- 1280 px (escritorio) → 4 tarjetas por fila
- 768 px (tablet) → 2 tarjetas por fila
- 390 px (teléfono) → 1 tarjeta por fila

Lo resuelven las clases `row row-cols-1 row-cols-sm-2 row-cols-lg-4` de
Bootstrap en `ListaProductos.tsx`, más el menú plegable del `Navbar`.
