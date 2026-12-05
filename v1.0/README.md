# Proyecto_AlquiTech
Repositorio AlquiTech

Versión 1.0: versión para el despliegue. Los datos de prueba de la web son ahora los mismos que los de la base de datos (`bbdd/schema.sql`), así que el frontend y el backend cuentan la misma historia. Además, los comentarios del código se han simplificado. Las páginas son las mismas que en la v0.9.

## Novedades respecto a la v0.9

### Los datos de la web coinciden con la base de datos
Se ha adaptado el frontend a los datos de prueba de la base de datos importada en Aiven, sin tocar la base de datos:

- **Los 4 pisos**: títulos, direcciones, precios, fianzas, habitaciones, baños, superficie, disponibilidad, descripciones, características y textos de las fotos de `schema.sql`:
  - Ático luminoso con terraza en Salamanca (Madrid) · 1.650 €
  - Piso moderno reformado en Eixample (Barcelona) · 1.450 €
  - Apartamento céntrico junto a Ruzafa (Valencia) · 980 € · alquilado
  - Vivienda exterior tranquila en Nervión (Sevilla) · 890 €
- **Las fotos** se llaman como en la base de datos (`piso_salamanca.jpg`, `piso_eixample.jpg`, `piso_ruzafa.jpg` y `piso_nervion.jpg`, cada una con sus fotos `-2`, `-3` y `-4` del carrusel). Son las mismas fotos de Unsplash, reasignadas a cada piso.
- **Los usuarios**: el propietario es Carlos Mendoza Ruiz (propietario@alquitech.es) y la inquilina, Lucía Fernández Gómez (inquilino@alquitech.es), con sus datos de la base de datos en la cabecera y en "Mi perfil".
- **Panel de la inquilina**: la historia de Lucía en el piso de Valencia (contrato del 01/11/2026 al 31/10/2027, pago de noviembre pagado y de diciembre pendiente, incidencia INC-001 "Goteo leve en grifo de cocina" y sus mensajes).
- **Panel del propietario**: sus 4 pisos y el contrato, los pagos, la incidencia y los mensajes de Lucía. En las solicitudes, además de la de Lucía (aceptada), hay tres de otras personas para los pisos disponibles, para que se vea el sistema de solvencia en estrellas.

### Pisos alquilados
- Cada piso tiene un `estado` ("disponible" o "alquilado"), como en la base de datos.
- Los pisos alquilados no salen en el catálogo.
- En la ficha de un piso alquilado, la disponibilidad dice "No disponible (alquilado)" y, en lugar del botón "Solicitar alquiler", sale un aviso. En "Solicitar alquiler" tampoco se puede solicitar.

### Comentarios del código más generales
- Los comentarios del HTML, del CSS y del JavaScript explican ahora qué es cada cosa, sin el detalle paso a paso. Se mantienen los títulos de los bloques, los índices de cada archivo y los avisos `Pendiente`.
- El código es exactamente el mismo: solo han cambiado los comentarios.
- El equipo guarda aparte una copia con los comentarios detallados para preparar el vídeo y la memoria.

### Pruebas
- Pruebas unitarias con Jest: 31 de 31 superadas.
- Las 32 páginas, revisadas en el navegador: sin errores, sin imágenes ni enlaces rotos y sin desplazamiento horizontal en el móvil (375 px).
- Los contadores de los paneles coinciden con lo que se ve en cada página.
- Probadas las acciones: confirmar un pago, cambiar el estado de una incidencia, aceptar una solicitud, enviar un mensaje y guardar el perfil.

## Archivos cambiados
- `JS/scripts.js` (datos de los pisos con su estado, incidencias y contratos; catálogo, ficha y solicitar alquiler con los pisos alquilados; comentarios)
- `CSS/style.css` (aviso de inmueble alquilado; comentarios)
- `HTML/`: las páginas del catálogo, la ficha, los paneles y las páginas del propietario y del inquilino (datos), y todas por los comentarios
- `404.html` (comentarios)
- `IMG/`: las fotos de los pisos con los nombres de la base de datos (se quitan las de la v0.9)

## Qué falta (necesita el backend)
- Conectar el catálogo, el registro, el login y publicar inmueble con la API. Entonces se quitará la caja "Vistas de demo".
- El resto de pantallas (contratos, pagos, incidencias, solicitudes y mensajes) siguen con datos de prueba.
- Todos estos puntos están marcados con comentarios `Pendiente` en el HTML y el JavaScript.

## Cómo verlo
Abrir la carpeta `v1.0` con un servidor local (por ejemplo, Live Server de VS Code) y entrar en `HTML/index.html`. Con la caja "Vistas de demo" se entra al panel del propietario o de la inquilina.
