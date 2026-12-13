# AlquiTech

Aplicación web para la gestión del alquiler de inmuebles entre **propietarios** e **inquilinos**.

Proyecto intermodular de 2 Aplicaciones Web (DAW) · Grupo 2 – AlquiTech.

Esta rama (`main`) contiene solo la **última versión revisada** de la web. Las versiones anteriores (`v0.0` a `v1.1`) se conservan en la rama `Producción`, donde se van subiendo los cambios conforme se desarrolla el proyecto.

---

## Equipo

| Persona | Rol | Tareas principales |
|---|---|---|
| Nadia Pérez | CEO y Project Manager | Coordinación del proyecto, organización de tareas, integración frontend + backend, testing y control de calidad, documentación |
| Edson Vilchez | Backend Manager | Lógica del servidor, base de datos, APIs REST, seguridad y autenticación |
| Andrea Hernández | Frontend Manager | Diseño de interfaz (HTML, CSS, JS), experiencia de usuario (UX/UI), integración con APIs |

---

## Versión actual: v1.3

La carpeta [`v1.3`](v1.3) contiene el **frontend completo** de la web, preparado para el despliegue: parte pública, pantallas del propietario y del inquilino, solicitudes de alquiler con sistema de solvencia (scoring) en estrellas, páginas legales y de contacto, y perfil de usuario con menú en la cabecera y foto de perfil.

Respecto a la v0.7, incluye:
- **v0.8**: las correcciones de la fase de testeo (la validación del DNI comprueba la letra de control y la caja de demo ya no tapa contenido en el móvil).
- **v0.9**: fotos nuevas de los pisos, carrusel de fotos en la ficha del inmueble, aviso de proyecto académico al entrar, icono de la pestaña, página de error 404 y descripción de cada página.
- **v1.0**: los datos de prueba (pisos, usuarios, contratos, pagos, incidencias y mensajes) son los mismos que los de la base de datos, los pisos alquilados no se pueden solicitar y los comentarios del código son más generales.
- **v1.1**: primera conexión con el backend. El catálogo, el registro, el inicio de sesión, publicar inmueble y "Mis inmuebles" usan la API de Render. La sesión del usuario sale en la cabecera, las cuentas nuevas ven los paneles vacíos y se quita la caja de demo.
- **v1.2**: el registro acepta también el NIE (y por tanto el TIE) de las personas extranjeras, además del DNI.
- **v1.3**: la web usa 8 rutas nuevas de la API para editar inmuebles y el perfil y para gestionar las solicitudes y las incidencias. Si una ruta todavía no existe, esa parte sigue con los datos de prueba.

Contratos, pagos y mensajes usan los datos de prueba de la base de datos.

La carpeta `v1.2` se mantiene de momento porque es la que publica Render. Cuando la web publicada use la `v1.3`, se borrará.

### Estructura

```
v1.3/
├── HTML/    Páginas de la web
├── CSS/     Hoja de estilos
├── JS/      Scripts (conexión con la API, menú, validación de formularios, filtros, carrusel y aviso)
├── IMG/     Logo, iconos y fotografías
├── 404.html Página de error para direcciones que no existen
└── README.md
```

### Páginas (32)

**Parte pública**
- **Inicio** (`index.html`): presentación de AlquiTech, funcionalidades y roles.
- **Registro** (`registro.html`) e **Iniciar sesión** (`login.html`), con validación.
- **Recuperar contraseña** (`recuperar-contrasena.html`).
- **Inmuebles** (`inmuebles.html`): catálogo con filtros por ciudad y precio.
- **Detalle de inmueble** (`detalle-inmueble.html`): ficha de cada inmueble, con carrusel de fotos.
- **¿Cómo funciona?** (`como-funciona.html`): guía paso a paso y preguntas frecuentes.
- **Contacto** (`contacto.html`), **Aviso legal** (`aviso-legal.html`) y **Política de privacidad** (`privacidad.html`).

**Propietario**
- **Panel** (`dashboard-propietario.html`).
- **Mis inmuebles** (`mis-inmuebles.html`), **Publicar inmueble** (`publicar-inmueble.html`) y **Editar inmueble** (`editar-inmueble.html`).
- **Solicitudes de alquiler** (`solicitudes-propietario.html`): aceptar o rechazar, con la solvencia de cada solicitud.
- **Contratos** (`contratos-propietario.html`) y **Detalle de contrato** (`detalle-contrato.html`).
- **Pagos** (`pagos-propietario.html`): con filtro y opción de confirmar los pagos.
- **Incidencias** (`incidencias-propietario.html`) y **Detalle de incidencia** (`detalle-incidencia-propietario.html`), con cambio de estado.
- **Mensajes** (`mensajes-propietario.html`).
- **Mi perfil** (`perfil-propietario.html`).

**Inquilino**
- **Panel** (`dashboard-inquilino.html`).
- **Solicitar alquiler** (`solicitar-alquiler.html`).
- **Mi contrato** (`mi-contrato.html`).
- **Pagos** (`pagos-inquilino.html`) y **Subir justificante** (`subir-justificante.html`).
- **Incidencias** (`incidencias-inquilino.html`), **Nueva incidencia** (`nueva-incidencia.html`) y **Detalle de incidencia** (`detalle-incidencia-inquilino.html`).
- **Mensajes** (`mensajes-inquilino.html`).
- **Mi perfil** (`perfil-inquilino.html`).

---

## Historial de versiones

Cada versión nueva se añade en su propia carpeta en la rama `Producción`. Cuando una versión está revisada, pasa a `main` y esta rama se queda solo con la última.

| Versión | Descripción |
|---|---|
| `v0.0` | Prototipado temprano: código de prueba de la fase inicial de desarrollo. |
| `v0.1` | Frontend con el diseño real de los mockups: 6 páginas, estilos de la guía de estilo definitiva y validación de formularios con JavaScript. |
| `v0.2` | Añade la página de detalle de inmueble, a la que se llega desde el catálogo. |
| `v0.3` | Añade el formulario de publicar inmueble del propietario, con validación. |
| `v0.4` | Añade el listado "Mis inmuebles" del propietario. |
| `v0.5` | Añade las pantallas del inquilino: mi contrato, pagos, incidencias (listado y formulario) y mensajes. |
| `v0.6` | Añade las pantallas del propietario: contratos, pagos, incidencias y mensajes. |
| `v0.7` | Frontend completo: detalles de incidencia y contrato, editar inmueble, solicitudes de alquiler con solvencia en estrellas, ¿Cómo funciona?, páginas legales y contacto, recuperar contraseña, justificantes, confirmar pagos y perfil con menú y foto. |
| `v0.8` | Correcciones de la fase de testeo: la validación del DNI comprueba la letra de control y la caja de demo ya no tapa contenido en el móvil. |
| `v0.9` | Preparación para el despliegue: fotos nuevas de los pisos, carrusel de fotos en la ficha del inmueble, aviso de proyecto académico al entrar, icono de la pestaña, página de error 404 y descripción de cada página. |
| `v1.0` | Versión para el despliegue: los datos de prueba coinciden con los de la base de datos, los pisos alquilados no se pueden solicitar y los comentarios del código son más generales. |
| `v1.1` | Primera conexión con el backend: el catálogo, el registro, el inicio de sesión y publicar inmueble usan la API de Render. Sesión del usuario en la cabecera, paneles vacíos para las cuentas nuevas y se quita la caja de demo. |
| `v1.2` | El registro acepta también el NIE (y por tanto el TIE) de las personas extranjeras, además del DNI, comprobando su letra de control. |
| `v1.3` | La web usa 8 rutas nuevas de la API para editar inmuebles y el perfil, y para gestionar las solicitudes y las incidencias. Si una ruta todavía no existe, esa parte sigue con los datos de prueba. |

---

## Tecnologías

**Frontend:** HTML5, CSS3 y JavaScript sin librerías. Se conecta con la API con `fetch`, y la sesión del usuario se guarda en el navegador con `localStorage`. Tipografías Montserrat (títulos) y Lato (texto) de Google Fonts. La foto de perfil se guarda de momento en el navegador con `localStorage`, y el aviso de proyecto académico recuerda con `sessionStorage` que ya se ha visto. Las fotos de los pisos son de Unsplash (licencia gratuita).

**Backend:** API REST con Node.js, Express y TypeScript, desplegada en Render, y base de datos MySQL en Aiven.

---

## Cómo ver la web

1. Descargar o clonar el repositorio.
2. Abrir en el navegador el archivo `v1.3/HTML/index.html`. Lo mejor es abrir la carpeta `v1.3` con un servidor local (por ejemplo, Live Server de VS Code); con doble clic también funciona, salvo la página 404.
3. Para entrar a los paneles, iniciar sesión con un usuario de prueba de la base de datos (propietario@alquitech.es o inquilino@alquitech.es) o crear una cuenta nueva desde "Registrarse".

No hace falta instalar nada.

---

## Estado del proyecto

- [x] Prototipo inicial (v0.0)
- [x] Diseño de pantallas y frontend con el diseño real (v0.1)
- [x] Detalle de inmueble, publicar inmueble y mis inmuebles (v0.2 a v0.4)
- [x] Pantallas del inquilino y del propietario: contratos, pagos, incidencias y mensajes (v0.5 y v0.6)
- [x] Frontend completo: detalles, solicitudes con solvencia, páginas legales y contacto, perfil de usuario (v0.7)
- [x] Fase de testeo del frontend: banco de pruebas y corrección de las incidencias encontradas (v0.8)
- [x] Preparación del frontend para el despliegue: fotos y carrusel, aviso, favicon, página 404 y descripciones (v0.9)
- [x] Datos del frontend iguales a los de la base de datos y comentarios más generales (v1.0)
- [x] Conexión con el backend: catálogo, registro, inicio de sesión y publicar inmueble (v1.1)
- [x] Frontend preparado para editar inmuebles y el perfil, solicitudes e incidencias con la API (v1.3)
- [x] Despliegue
