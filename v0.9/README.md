# Proyecto_AlquiTech
Repositorio AlquiTech

Versión 0.9: preparación para el despliegue. Mejora la parte visual de los inmuebles (fotos nuevas y carrusel en la ficha) y añade lo necesario para publicar la web en Internet: aviso de proyecto académico, icono de la pestaña, página de error 404 y descripción de cada página. Las páginas son las mismas que en la v0.8.

## Novedades respecto a la v0.8

### Fotos nuevas de los inmuebles
- Las fotos de los 4 pisos del catálogo se cambian por fotos de mayor calidad (1232 × 720 px, la misma proporción que las tarjetas). Las anteriores eran de 308 × 180 px y se veían borrosas en la ficha.
- Pasan de PNG a JPG, que pesa menos (de 110 a 150 KB cada una).
- Son fotos gratuitas de Unsplash (licencia de Unsplash). Los autores se citan en la bibliografía de la memoria.

### Carrusel de fotos en la ficha del inmueble
- Cada piso tiene 4 fotos: salón, dormitorio, cocina y baño (en el estudio de Valencia, cuatro vistas del mismo estudio).
- Se pasa de foto con las flechas, con los puntos de debajo, con las teclas ← y → o deslizando el dedo en el móvil. Arriba a la derecha hay un contador ("1 / 4"). Al llegar a la última foto vuelve a la primera.
- Si un piso tiene una sola foto, no salen ni flechas ni contador.
- En los datos de prueba de `JS/scripts.js`, cada piso tiene ahora una lista `fotos`. El campo `imagen` sigue siendo la foto principal del catálogo, de editar inmueble y de solicitar alquiler.

### Aviso de proyecto académico
- Al entrar en la web sale una ventana que avisa de que AlquiTech es el proyecto final del CFGS en Desarrollo de Aplicaciones Web, de que los datos son ficticios y de que no hay que introducir datos personales reales.
- Sale una vez por sesión (se guarda en `sessionStorage`): no vuelve a salir al cambiar de página, y sí al volver a entrar otro día.
- Solo se cierra con el botón "Entendido". Mientras está abierta, la página de detrás no se puede usar.
- Aparece con una animación suave (el fondo se oscurece y la ventana sube) y se desvanece al cerrarla. Si el sistema tiene activado "reducir movimiento", sale sin animación.
- La crea el JavaScript, así que no hay que copiarla en cada página.

### Preparación para el despliegue
- **Icono de la pestaña (favicon)**: la casita del logo sobre fondo turquesa. También sirve de icono si se guarda la web en la pantalla de inicio del móvil.
- **Página de error 404** (`404.html`): la enseña el servidor cuando se escribe una dirección que no existe, con botones para volver al inicio o al catálogo. Está en la carpeta principal de la versión (no en `HTML/`) porque es donde la buscan los servidores, y usa rutas absolutas (`/CSS/...`).
- **Descripción de cada página** (`<meta name="description">`): el texto que sale en los buscadores y al compartir el enlace.

### Pruebas
- Pruebas unitarias con Jest: 31 de 31 superadas (las mismas que en la v0.8).
- Carrusel probado en los 4 pisos, en escritorio y en el móvil (375 px, sin desplazamiento horizontal).
- Aviso probado en escritorio, móvil y con el teclado.
- Las 32 páginas tienen favicon y descripción.

## Archivos cambiados
- `JS/scripts.js` (bloque 8: fotos de los pisos y carrusel; bloque 27 nuevo: aviso de proyecto académico)
- `CSS/style.css` (bloque 11: carrusel; bloque 16: carrusel en el móvil; bloque 17 nuevo: aviso)
- `HTML/detalle-inmueble.html` (carrusel en lugar de la foto única)
- `HTML/inmuebles.html` y `HTML/mis-inmuebles.html` (fotos en JPG)
- Las 32 páginas de `HTML/` (favicon y descripción)
- `404.html` (nuevo)
- `IMG/`: 16 fotos nuevas de los pisos en JPG (se quitan los 4 PNG antiguos), `favicon.png`, `apple-touch-icon.png` y `alquitech-logo-claro.png` (logo para fondo blanco, el del aviso)

## Qué falta (necesita el backend)
- Iniciar sesión de verdad y llevar a cada usuario a su panel. Entonces se quitará la caja "Vistas de demo".
- Que el catálogo, el registro y publicar inmueble usen la API del backend.
- Descargar el contrato y los documentos, y ver los justificantes de pago.
- Subir la foto de perfil al servidor (ahora se guarda solo en el navegador).
- Todos estos puntos están marcados con comentarios `Pendiente` en el HTML y el JavaScript.

## Cómo verlo
Lo mejor es abrir la carpeta `v0.9` con un servidor local (por ejemplo, Live Server de VS Code) y entrar en `HTML/index.html`. Abriendo el archivo con doble clic también funciona, salvo la página 404, que necesita un servidor.

Con la caja "Vistas de demo" (abajo a la derecha en escritorio, al final de la página en el móvil) se entra al panel del propietario o del inquilino.
