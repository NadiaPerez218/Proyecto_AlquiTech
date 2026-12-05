# Proyecto_AlquiTech
Repositorio AlquiTech

Versión 1.2: el registro acepta también el NIE de las personas extranjeras (el número que aparece en su tarjeta TIE), además del DNI. El resto de la web es igual que en la v1.1.

## Novedades respecto a la v1.1

### Registro con DNI o NIE
- **DNI:** 8 números y su letra (por ejemplo, `12345678Z`), como hasta ahora.
- **NIE:** X, Y o Z, 7 números y su letra (por ejemplo, `X1234567L`). El TIE, la tarjeta de identidad de las personas extranjeras, lleva este mismo número, así que también se puede usar.
- Se sigue comprobando la letra de control. En el NIE, la letra del principio se cambia por un número (X = 0, Y = 1, Z = 2) y la letra final se calcula igual que en el DNI (resto de dividir entre 23).
- No hace falta cambiar nada en la API ni en la base de datos: el campo `dni` admite hasta 20 caracteres.

### Textos
- En el registro y en "Mi perfil", el campo se llama ahora "DNI o NIE".
- Mensaje de error: "Escribe un DNI o NIE válido con su letra, por ejemplo 12345678Z o X1234567L."
- "¿Cómo funciona?" y la política de privacidad hablan de "DNI o NIE".

### Pruebas
- Pruebas unitarias con Jest: 36 de 36 superadas (5 nuevas para el NIE: con X, Y y Z, en minúsculas, con la letra equivocada, con otra letra al principio y con un número de menos).
- Probado en el navegador: un NIE con la letra equivocada da error y no se envía; uno correcto se registra y llega a la API en mayúsculas.

## Archivos cambiados
- `JS/scripts.js` (validación del DNI o NIE y mensajes del registro)
- `HTML/registro.html`, `HTML/perfil-propietario.html` y `HTML/perfil-inquilino.html` (campo "DNI o NIE")
- `HTML/como-funciona.html` y `HTML/privacidad.html` (textos)

## Qué falta (necesita el backend)
- Contratos, pagos, incidencias, solicitudes, mensajes y guardar el perfil siguen con datos de prueba. Están marcados con comentarios `Pendiente` en el HTML y el JavaScript.
- Subir fotos de los pisos y de perfil, y los justificantes de pago (la API todavía no recibe archivos).
- Guardar las características de los pisos y editar un inmueble en la base de datos.

## Cómo verlo
Abrir la carpeta `v1.2` con un servidor local (por ejemplo, Live Server de VS Code) y entrar en `HTML/index.html`. Para entrar a los paneles, iniciar sesión con un usuario de prueba de la base de datos:

| Rol | Correo |
|---|---|
| Propietario (Carlos Mendoza Ruiz) | propietario@alquitech.es |
| Inquilina (Lucía Fernández Gómez) | inquilino@alquitech.es |

También se puede crear una cuenta nueva desde "Registrarse", con un DNI o un NIE ficticio que tenga su letra correcta (por ejemplo, `12345678Z` o `X1234567L`).
