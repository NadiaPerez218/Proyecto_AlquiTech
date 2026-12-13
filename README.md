# AlquiTech

Aplicación web para la gestión del alquiler de inmuebles entre **propietarios** e **inquilinos**.

Proyecto intermodular de 2 Aplicaciones Web (DAW) · Grupo 2 – AlquiTech.

Esta rama (`Producción`) es donde se van subiendo los cambios y las diferentes versiones de la web conforme se desarrolla. Cuando una versión está revisada, se une a `main`.

---

## Equipo

| Persona | Rol | Tareas principales |
|---|---|---|
| Nadia Pérez | CEO y Project Manager | Coordinación del proyecto, organización de tareas, integración frontend + backend, testing y control de calidad, documentación |
| Edson Vilchez | Backend Manager | Lógica del servidor, base de datos, APIs REST, seguridad y autenticación |
| Andrea Hernández | Frontend Manager | Diseño de interfaz (HTML, CSS, JS), experiencia de usuario (UX/UI), integración con APIs |

---

## Versiones

Cada versión vive en su propia carpeta, para conservar el historial de cómo ha ido evolucionando la web.

| Carpeta | Descripción |
|---|---|
| [`v0.0`](v0.0) | Prototipado temprano: código de prueba de la fase inicial de desarrollo. |
| [`v0.1`](v0.1) | Frontend con el diseño real de los mockups: 6 páginas, estilos de la guía de estilo definitiva y validación de formularios con JavaScript. |
| [`v0.2`](v0.2) | Añade la página de detalle de inmueble, a la que se llega desde el catálogo. |
| [`v0.3`](v0.3) | Añade el formulario de publicar inmueble del propietario, con validación. |
| [`v0.4`](v0.4) | Añade el listado "Mis inmuebles" del propietario. |
| [`v0.5`](v0.5) | Añade las pantallas del inquilino: mi contrato, pagos, incidencias (listado y formulario) y mensajes. |
| [`v0.6`](v0.6) | Añade las pantallas del propietario: contratos, pagos, incidencias y mensajes. |
| [`v0.7`](v0.7) | Frontend completo: detalles de incidencia y contrato, editar inmueble, solicitudes de alquiler con solvencia en estrellas, ¿Cómo funciona?, páginas legales y contacto, recuperar contraseña, justificantes, confirmar pagos y perfil con menú y foto. |
| [`v0.8`](v0.8) | Correcciones de la fase de testeo: la validación del DNI comprueba la letra de control y la caja de demo ya no tapa contenido en el móvil. |
| [`v0.9`](v0.9) | Preparación para el despliegue: fotos nuevas de los pisos, carrusel de fotos en la ficha del inmueble, aviso de proyecto académico al entrar, icono de la pestaña, página de error 404 y descripción de cada página. |
| [`v1.0`](v1.0) | Versión para el despliegue: los datos de prueba (pisos, usuarios, contratos, pagos, incidencias y mensajes) coinciden con los de la base de datos, los pisos alquilados no se pueden solicitar y los comentarios del código son más generales. |
| [`v1.1`](v1.1) | Primera conexión con el backend: el catálogo, el registro, el inicio de sesión y publicar inmueble usan la API de Render. Sesión del usuario en la cabecera, paneles vacíos para las cuentas nuevas y se quita la caja de demo. |
| [`v1.2`](v1.2) | El registro acepta también el NIE (y por tanto el TIE) de las personas extranjeras, además del DNI, comprobando su letra de control. |
| [`v1.3`](v1.3) | La web ya usa 8 rutas nuevas de la API para editar inmuebles y el perfil y para gestionar las solicitudes y las incidencias. Si una ruta todavía no existe, esa parte sigue con los datos de prueba. |

### Estructura de cada versión

```
vX.X/
├── HTML/    Páginas de la web
├── CSS/     Hoja de estilos
├── JS/      Scripts (menú, validación de formularios, filtros)
├── IMG/     Logo, iconos y fotografías
├── 404.html Página de error para direcciones que no existen (desde la v0.9)
└── README.md
```

---

## Páginas de la versión actual (v1.3)

La v1.3 tiene las mismas páginas que la v0.7, más la página de error `404.html` (desde la v0.9). El catálogo, el registro, el inicio de sesión, publicar inmueble y "Mis inmuebles" ya funcionan con la API. Editar inmueble, Mi perfil, las solicitudes y las incidencias también la usan en cuanto sus rutas estén en el backend. El resto de los paneles usan los datos de prueba de la base de datos: el propietario Carlos Mendoza Ruiz y la inquilina Lucía Fernández Gómez.

**Parte pública**

- **Inicio** (`index.html`): presentación de AlquiTech, funcionalidades y roles.
- **Registro** (`registro.html`): alta de propietario o inquilino con validación (DNI o NIE).
- **Iniciar sesión** (`login.html`): acceso con correo y contraseña.
- **Inmuebles** (`inmuebles.html`): catálogo con filtros por ciudad y precio.
- **Detalle de inmueble** (`detalle-inmueble.html`), nueva en la v0.2, con carrusel de fotos desde la v0.9.
- **¿Cómo funciona?** (`como-funciona.html`), nueva en la v0.7.
- **Contacto** (`contacto.html`), nueva en la v0.7.
- **Aviso legal** (`aviso-legal.html`), nueva en la v0.7.
- **Política de privacidad** (`privacidad.html`), nueva en la v0.7.
- **Recuperar contraseña** (`recuperar-contrasena.html`), nueva en la v0.7.

**Propietario**
- **Panel del propietario** (`dashboard-propietario.html`).
- **Mis inmuebles** (`mis-inmuebles.html`), nueva en la v0.4.
- **Publicar inmueble** (`publicar-inmueble.html`), nueva en la v0.3.
- **Editar inmueble** (`editar-inmueble.html`), nueva en la v0.7.
- **Solicitudes de alquiler** (`solicitudes-propietario.html`), nueva en la v0.7.
- **Contratos** (`contratos-propietario.html`), nueva en la v0.6.
- **Detalle de contrato** (`detalle-contrato.html`), nueva en la v0.7.
- **Pagos** (`pagos-propietario.html`), nueva en la v0.6.
- **Incidencias** (`incidencias-propietario.html`), nueva en la v0.6.
- **Detalle de incidencia** (`detalle-incidencia-propietario.html`), nueva en la v0.7.
- **Mensajes** (`mensajes-propietario.html`), nueva en la v0.6.
- **Mi perfil** (`perfil-propietario.html`), nueva en la v0.7.

**Inquilino**
- **Panel del inquilino** (`dashboard-inquilino.html`).
- **Solicitar alquiler** (`solicitar-alquiler.html`), nueva en la v0.7.
- **Mi contrato** (`mi-contrato.html`), nueva en la v0.5.
- **Pagos** (`pagos-inquilino.html`), nueva en la v0.5.
- **Subir justificante** (`subir-justificante.html`), nueva en la v0.7.
- **Incidencias** (`incidencias-inquilino.html`), nueva en la v0.5.
- **Nueva incidencia** (`nueva-incidencia.html`), nueva en la v0.5.
- **Detalle de incidencia** (`detalle-incidencia-inquilino.html`), nueva en la v0.7.
- **Mensajes** (`mensajes-inquilino.html`), nueva en la v0.5.
- **Mi perfil** (`perfil-inquilino.html`), nueva en la v0.7.

---

## Tecnologías

**Frontend (v1.3):** HTML5, CSS3 y JavaScript sin librerías. Se conecta con la API con `fetch`, y la sesión del usuario se guarda en el navegador con `localStorage`. Tipografías Montserrat (títulos) y Lato (texto) de Google Fonts. La foto de perfil se guarda de momento en el navegador con `localStorage`, y el aviso de proyecto académico recuerda con `sessionStorage` que ya se ha visto. Las fotos de los pisos son de Unsplash (licencia gratuita).

**Backend:** API REST con Node.js, Express y TypeScript, desplegada en Render, y base de datos MySQL en Aiven.

---

## Cómo ver la web

1. Descargar o clonar el repositorio.
2. Abrir en el navegador el archivo `index.html` de la versión que se quiera ver, por ejemplo `v0.1/HTML/index.html`.

No hace falta instalar nada.

---

## Estado del proyecto

- [x] Prototipo inicial (v0.0)
- [x] Diseño de pantallas y frontend con el diseño real (v0.1)
- [x] Detalle de inmueble, publicar inmueble y mis inmuebles (v0.2 a v0.4)
- [x] Pantallas del inquilino: contrato, pagos, incidencias y mensajes (v0.5)
- [x] Pantallas del propietario: contratos, pagos, incidencias y mensajes (v0.6)
- [x] Frontend completo: detalles, solicitudes con solvencia, páginas legales y contacto, perfil de usuario (v0.7)
- [x] Fase de testeo del frontend: banco de pruebas y corrección de las incidencias encontradas (v0.8)
- [x] Preparación del frontend para el despliegue: fotos y carrusel, aviso, favicon, página 404 y descripciones (v0.9)
- [x] Datos del frontend iguales a los de la base de datos y comentarios más generales (v1.0)
- [x] Conexión con el backend: catálogo, registro, inicio de sesión y publicar inmueble (v1.1)
- [x] Frontend preparado para editar inmuebles y el perfil, solicitudes e incidencias con la API (v1.3)
- [x] Despliegue
