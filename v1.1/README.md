# Proyecto_AlquiTech
Repositorio AlquiTech

Versión 1.1: primera conexión del frontend con el backend. El catálogo, el registro, el inicio de sesión y publicar inmueble usan ya la API desplegada en Render (`https://proyecto-alquitech.onrender.com`), con la base de datos de Aiven. Se quita la caja "Vistas de demo": ahora se entra con una cuenta de verdad.

## Novedades respecto a la v1.0

### Conexión con la API
- **Catálogo** (`inmuebles.html`): los pisos se piden a la API (`GET /api/inmuebles`). Si la API no responde, se quedan los pisos de prueba del HTML.
- **Ficha del inmueble y solicitar alquiler**: si el piso no está en los datos de prueba (por ejemplo, uno recién publicado), se busca en la API.
- **Registro** (`registro.html`): crea la cuenta en la base de datos (`POST /api/usuarios`) como propietario o inquilino. Avisa si el correo o el DNI ya están registrados y, si todo va bien, lleva al inicio de sesión.
- **Inicio de sesión** (`login.html`): comprueba el correo y la contraseña con la API (`POST /api/login`) y lleva a cada persona a su panel según su rol.
- **Publicar inmueble**: guarda el piso en la base de datos (`POST /api/inmuebles`) a nombre del propietario conectado. Como la API todavía no puede recibir archivos, el piso se guarda con una foto genérica ("Sin foto"). Las características (ascensor, terraza...) no se guardan porque la tabla de inmuebles no las tiene.
- **Mis inmuebles y panel del propietario**: la tabla de inmuebles y el contador enseñan los pisos reales del propietario conectado.
- **Editar inmueble**: también encuentra los pisos que solo están en la API.
- Mientras se espera a la API, el botón cambia su texto ("Entrando...", "Creando cuenta...", "Publicando...") y se desactiva. El servidor gratuito de Render se duerme si nadie lo usa, así que la primera petición puede tardar hasta un minuto.

### Sesión del usuario
- Al iniciar sesión, los datos del usuario se guardan en el navegador (`localStorage`) y salen en la cabecera y en "Mi perfil" (nombre, apellidos, correo e iniciales).
- "Cerrar sesión" borra la sesión y vuelve al inicio.
- Si ya hay una sesión iniciada, el inicio, el login, el registro y recuperar contraseña llevan directamente al panel que corresponde (propietario o inquilino). El catálogo y las fichas se pueden seguir viendo.

### Paneles de las cuentas nuevas
- Los contratos, pagos, incidencias, solicitudes y mensajes todavía no se piden a la API: siguen siendo los datos de prueba de Carlos (propietario) y Lucía (inquilina), los usuarios de prueba de la base de datos.
- Si entra otra cuenta, esos datos se quitan y se ve el panel vacío, con cifras a 0 y avisos como "Todavía no hay pagos." Las partes que se vacían están marcadas en el HTML con atributos `data-prueba-*`.

### Otros cambios
- Se quita la caja "Vistas de demo" de todas las páginas.
- Nueva imagen `IMG/sin-foto.jpg` para los pisos publicados sin foto.

### Pruebas
- Pruebas unitarias con Jest: 31 de 31 superadas.
- Probado en el navegador con respuestas de la API simuladas: catálogo, registro (cuenta creada, correo o DNI repetidos, sin conexión), login (propietario, inquilino, datos incorrectos, sin conexión), publicar inmueble, mis inmuebles, editar, paneles vacíos y la entrada directa al panel con la sesión iniciada.
- Las 32 páginas, sin errores con cinco tipos de usuario (propietario nuevo, inquilino nuevo, Carlos, Lucía y sin sesión) y sin desplazamiento horizontal en el móvil (375 px).
- Probado también por el equipo con la API real de Render.

## Archivos cambiados
- `JS/scripts.js` (nuevo bloque 0 de conexión con la API, sesión y datos de prueba; catálogo, ficha, registro, login, publicar, mis inmuebles, editar y cabecera)
- `CSS/style.css` (mensajes de los formularios; se quitan los estilos de la caja de demo)
- `HTML/`: todas las páginas (se quita la caja de demo); registro, login y publicar inmueble (mensajes y botones); panel del propietario, mis inmuebles y las páginas de los paneles (datos de prueba marcados)
- `404.html` (se quita la caja de demo)
- `IMG/sin-foto.jpg` (nueva)

## Qué falta (necesita el backend)
- Contratos, pagos, incidencias, solicitudes, mensajes y guardar el perfil siguen con datos de prueba. Están marcados con comentarios `Pendiente` en el HTML y el JavaScript.
- Subir fotos de los pisos y de perfil, y los justificantes de pago (la API todavía no recibe archivos).
- Guardar las características de los pisos y editar un inmueble en la base de datos.

## Cómo verlo
Abrir la carpeta `v1.1` con un servidor local (por ejemplo, Live Server de VS Code) y entrar en `HTML/index.html`. Para entrar a los paneles, iniciar sesión con un usuario de prueba de la base de datos:

| Rol | Correo |
|---|---|
| Propietario (Carlos Mendoza Ruiz) | propietario@alquitech.es |
| Inquilina (Lucía Fernández Gómez) | inquilino@alquitech.es |

También se puede crear una cuenta nueva desde "Registrarse".
