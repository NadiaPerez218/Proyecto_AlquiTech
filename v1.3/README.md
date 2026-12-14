# Proyecto_AlquiTech
Repositorio AlquiTech

Versión 1.3: la web ya está preparada para 8 rutas nuevas de la API. Con ellas se pueden editar inmuebles y el perfil, y gestionar de verdad las solicitudes de alquiler y las incidencias. Mientras una ruta no exista en el backend, esa parte sigue funcionando como en la v1.2, con los datos de prueba.

## Novedades respecto a la v1.2

### Rutas nuevas que usa la web
| Ruta | Para qué sirve | Página |
|---|---|---|
| `PUT /api/inmuebles/:id` | Guardar los cambios de un inmueble | Editar inmueble |
| `PUT /api/usuarios/:id` | Guardar los datos del perfil | Mi perfil (propietario e inquilino) |
| `GET /api/incidencias?usuario=:id` | Ver las incidencias del inquilino o de los inmuebles del propietario | Incidencias y detalle de incidencia |
| `POST /api/incidencias` | Abrir una incidencia nueva | Nueva incidencia |
| `PUT /api/incidencias/:id` | Cambiar el estado de una incidencia (Abierta, En curso o Resuelta) | Detalle de incidencia del propietario |
| `POST /api/solicitudes` | Enviar una solicitud de alquiler con los ingresos | Solicitar alquiler |
| `GET /api/solicitudes?propietario=:id` | Ver las solicitudes de los inmuebles del propietario, con la solvencia en estrellas | Solicitudes de alquiler |
| `PUT /api/solicitudes/:id` | Aceptar o rechazar una solicitud | Solicitudes de alquiler |

Los campos que envía y espera cada ruta están explicados en el documento "Rutas API v1.3 - detalle para el backend".

### Si una ruta todavía no existe
- La web lo detecta (la API responde 404 sin JSON) y esa página funciona con los datos de prueba, como en la v1.2, con los avisos "Pendiente".
- Así se puede publicar esta versión antes de que estén todas las rutas, y cada parte empieza a usar la base de datos en cuanto su ruta exista, sin cambiar nada en la web.

### Conexión con las rutas del backend (14/12/2026)
- Las 8 rutas ya están hechas en la API y la web las usa.
- La web adapta los nombres de los campos que devuelve la API:
  - Incidencias: `inmueble_titulo` pasa a ser el inmueble, y `inquilino_nombre` + `inquilino_apellidos` el nombre del inquilino. El nombre del propietario se busca en la lista de usuarios (`GET /api/usuarios`).
  - Solicitudes: `inmueble_titulo` pasa a ser el inmueble, `inmueble_precio` el precio (para las estrellas de solvencia), y `inquilino_nombre` + `inquilino_apellidos` el nombre del inquilino. La ciudad se busca en la lista de inmuebles (`GET /api/inmuebles`).
- Probado en el navegador con la API publicada: listados y detalles de incidencias (propietario e inquilina) y solicitudes con sus estrellas.

### Otros cambios
- La ficha, "Editar inmueble" y "Solicitar alquiler" juntan los datos de la API con las fotos y las características de los pisos de prueba.
- Los mensajes de error de la API (`message`) se enseñan tal cual en los formularios.

### Pruebas
- Pruebas unitarias con Jest: 36 de 36 superadas.
- Probado con respuestas simuladas de la API (con la ruta hecha, sin la ruta y con errores) y en el navegador contra la API publicada.

## Archivos cambiados
- `JS/scripts.js` (llamadas a las rutas nuevas y vuelta a los datos de prueba si no existen)
- `HTML/editar-inmueble.html`, `HTML/solicitar-alquiler.html`, `HTML/nueva-incidencia.html`, `HTML/incidencias-inquilino.html`, `HTML/incidencias-propietario.html`, `HTML/detalle-incidencia-propietario.html`, `HTML/perfil-propietario.html` y `HTML/perfil-inquilino.html`

## Qué falta (necesita el backend)
- Contratos, pagos y mensajes siguen con datos de prueba.
- Subir fotos de los pisos y de perfil, y los justificantes de pago (la API todavía no recibe archivos).

## Cómo verlo
Abrir la carpeta `v1.3` con un servidor local (por ejemplo, Live Server de VS Code) y entrar en `HTML/index.html`. Para entrar a los paneles, iniciar sesión con un usuario de prueba de la base de datos:

| Rol | Correo |
|---|---|
| Propietario (Carlos Mendoza Ruiz) | propietario@alquitech.es |
| Inquilina (Lucía Fernández Gómez) | inquilino@alquitech.es |
