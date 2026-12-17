/* =====================================================================
   ALQUITECH - JAVASCRIPT (scripts.js)
   BLOQUES:
   0. Conexión con la API (dirección, peticiones, usuario conectado y datos de prueba)
   1. Menú fijo que se encoge al hacer scroll
   2. Funciones para mostrar y quitar errores (las usan registro y login)
   3. Funciones que comprueban los datos (nombre, correo, DNI o NIE, teléfono y números)
   4. Formulario de registro
   5. Formulario de login
   6. Paneles (dashboards)
   7. Catálogo de inmuebles (filtros)
   8. Detalle de inmueble (con el carrusel de fotos)
   9. Formulario de publicar inmueble
   10. Mis inmuebles (listado del propietario)
   11. Pagos (filtro por estado, del inquilino y del propietario)
   12. Incidencias (listado del inquilino y del propietario, y formulario de nueva incidencia)
   13. Mensajes (enviar un mensaje y elegir la conversación)
   14. Detalle de incidencia (del inquilino y del propietario, y cambiar el estado)
   15. Detalle de contrato (del propietario)
   16. Editar inmueble
   17. Formulario de contacto
   18. ¿Cómo funciona? (elegir el perfil y cerrar las preguntas)
   19. Solicitar alquiler (formulario del inquilino)
   20. Solicitudes de alquiler (solvencia, aceptar o rechazar, del propietario)
   21. Recuperar contraseña
   22. Subir justificante (inquilino)
   23. Confirmar pago (propietario)
   24. Mi perfil (datos personales y cambiar contraseña)
   25. Menú de perfil de la cabecera (propietario e inquilino)
   26. Foto de perfil (guardarla en el navegador y enseñarla en la cabecera)
   27. Aviso de proyecto académico (ventana al entrar, una vez por sesión)
   28. Avisos de las solicitudes (panel del inquilino)
   ===================================================================== */


/* =====================================================================
   0. CONEXIÓN CON LA API
   ===================================================================== */

// Dirección de la API
const API_URL = 'https://proyecto-alquitech.onrender.com';

// Hace una petición a la API y devuelve un objeto con tres datos
async function pedirApi(ruta, opciones) {
  try {
    const respuesta = await fetch(API_URL + ruta, opciones);
    let datos = null;
    try {
      datos = await respuesta.json();
    } catch (error) {
      datos = null;
    }
    return { ok: respuesta.ok, estado: respuesta.status, datos: datos };
  } catch (error) {
    return { ok: false, estado: 0, datos: null };
  }
}

// Envía datos a la API con el método POST, en formato JSON
function enviarApi(ruta, datos) {
  return pedirApi(ruta, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
}

// Envía cambios a la API con el método PUT
function cambiarApi(ruta, datos) {
  return pedirApi(ruta, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
}

// Algunas rutas de la API todavía no están hechas en el backend
function rutaSinHacer(respuesta) {
  return respuesta.estado === 404 && respuesta.datos === null;
}

// Mensaje de error de la API
function mensajeDeLaApi(respuesta, textoPorDefecto) {
  if (respuesta.datos && typeof respuesta.datos.message === 'string') {
    return respuesta.datos.message;
  }
  return textoPorDefecto;
}

// La API devuelve las fechas así
function fechaDeLaApi(fecha) {
  if (!fecha) {
    return '';
  }
  const partes = ('' + fecha).substring(0, 10).split('-');
  return partes[2] + '/' + partes[1] + '/' + partes[0];
}

// Junta el nombre y los apellidos que manda la API en un solo texto
function nombreCompleto(nombre, apellidos) {
  if (!nombre) {
    return '';
  }
  if (!apellidos) {
    return nombre;
  }
  return nombre + ' ' + apellidos;
}

// Usuario que ha iniciado sesión
const claveUsuario = 'alquitech-usuario';

function guardarUsuario(usuario) {
  try {
    localStorage.setItem(claveUsuario, JSON.stringify(usuario));
  } catch (error) {
    // Si el navegador no deja guardar
  }
}

// Devuelve el usuario conectado o null si nadie ha iniciado sesión
function usuarioConectado() {
  try {
    return JSON.parse(localStorage.getItem(claveUsuario));
  } catch (error) {
    return null;
  }
}

// Piso que se quería solicitar antes de iniciar sesión (solo dura mientras la pestaña está abierta)
const clavePisoParaVolver = 'alquitech-volver';

function guardarPisoParaVolver(pagina) {
  try {
    sessionStorage.setItem(clavePisoParaVolver, pagina);
  } catch (error) {
    // Si el navegador no deja guardar, se irá al panel como siempre
  }
}

// Devuelve la página guardada (o null) y la borra para que solo se use una vez
function sacarPisoParaVolver() {
  try {
    const pagina = sessionStorage.getItem(clavePisoParaVolver);
    sessionStorage.removeItem(clavePisoParaVolver);
    return pagina;
  } catch (error) {
    return null;
  }
}

function borrarUsuario() {
  try {
    localStorage.removeItem(claveUsuario);
  } catch (error) {
    // Nada que borrar
  }
}

// Escribe un mensaje en el recuadro de mensajes de un formulario
function mostrarMensajeFormulario(idMensaje, texto, tipo) {
  const mensaje = document.getElementById(idMensaje);
  mensaje.textContent = texto;
  mensaje.className = 'mensaje-formulario mensaje-' + tipo;
  mensaje.hidden = false;
}

function ocultarMensajeFormulario(idMensaje) {
  document.getElementById(idMensaje).hidden = true;
}

// Mientras se espera a la API, el botón se desactiva y cambia su texto ("Entrar" pasa a "Entrando...")
function ponerBotonEsperando(boton, textoEsperando) {
  boton.setAttribute('data-texto', boton.textContent);
  boton.textContent = textoEsperando;
  boton.disabled = true;
}

// Devuelve el botón a como estaba
function devolverBoton(boton) {
  boton.textContent = boton.getAttribute('data-texto');
  boton.disabled = false;
}

// La API guarda los precios con decimales
function precioDeLaApi(precio) {
  return conPuntoDeMiles(Math.round(Number(precio)));
}

// La API guarda la ruta de la foto
function fotoDeLaApi(imagen) {
  const partes = ('' + imagen).split('/');
  return '../IMG/' + partes[partes.length - 1];
}

// --- Datos de prueba de los paneles ---
// Si entra una cuenta que no es Carlos ni Lucía, se quitan los datos de prueba (atributos data-prueba-* del HTML)
function vaciarDatosDePrueba() {
  const usuario = usuarioConectado();

  // Sin nadie conectado, o con Carlos o Lucía, no se cambia nada
  if (usuario === null || usuario.id_usuario === 1 || usuario.id_usuario === 2) {
    return;
  }

  // Tablas, listas y chats
  const zonas = document.querySelectorAll('[data-prueba-vaciar]');
  for (let i = 0; i < zonas.length; i++) {
    const zona = zonas[i];
    const aviso = zona.getAttribute('data-prueba-vaciar');
    zona.innerHTML = '';

    if (aviso !== '') {
      if (zona.tagName === 'TBODY') {
        // En una tabla, el aviso es una fila con una celda que ocupa todas las columnas
        const fila = document.createElement('tr');
        const celda = document.createElement('td');
        celda.colSpan = zona.closest('table').querySelectorAll('th').length;
        celda.textContent = aviso;
        fila.appendChild(celda);
        zona.appendChild(fila);
      } else {
        // En una lista, el aviso es un elemento más
        const elemento = document.createElement('li');
        elemento.className = 'mensaje';
        elemento.textContent = aviso;
        zona.appendChild(elemento);
      }
    }
  }

  // Textos y cifras
  const textos = document.querySelectorAll('[data-prueba-texto]');
  for (let i = 0; i < textos.length; i++) {
    const nuevoTexto = textos[i].getAttribute('data-prueba-texto');
    if (textos[i].tagName === 'INPUT') {
      textos[i].value = nuevoTexto;
    } else {
      textos[i].textContent = nuevoTexto;
    }
  }

  // Partes que se esconden y partes que se enseñan
  const ocultar = document.querySelectorAll('[data-prueba-ocultar]');
  for (let i = 0; i < ocultar.length; i++) {
    ocultar[i].style.display = 'none';
  }
  const mostrar = document.querySelectorAll('[data-prueba-mostrar]');
  for (let i = 0; i < mostrar.length; i++) {
    mostrar[i].style.display = 'block';
  }
}

vaciarDatosDePrueba();

// --- Entrar directamente al panel si ya hay sesión ---
// Si ya hay sesión, el inicio, el login, el registro y recuperar contraseña llevan al panel según el rol
function irAlPanelSiHaySesion() {
  const usuario = usuarioConectado();
  if (usuario === null) {
    return;
  }

  // Nombre de la página actual
  let pagina = window.location.pathname.split('/').pop();
  if (pagina === '') {
    pagina = 'index.html';
  }

  const paginasDeEntrada = ['index.html', 'login.html', 'registro.html', 'recuperar-contrasena.html'];
  if (paginasDeEntrada.indexOf(pagina) === -1) {
    return;
  }

  // replace: así el botón "Atrás" del navegador no vuelve a esta página
  if (usuario.id_rol === 1) {
    window.location.replace('dashboard-propietario.html');
  } else if (usuario.id_rol === 2) {
    window.location.replace('dashboard-inquilino.html');
  }
}

irAlPanelSiHaySesion();

// El catálogo y la ficha tienen varias cabeceras: la pública, la del inquilino y (en la ficha) la del propietario
// Se enseña la que toca según quién haya entrado y se quitan las demás
function ponerCabeceraSegunElUsuario() {
  const cabeceraPublica = document.getElementById('cabecera-publica');

  // Solo en las páginas que tienen varias cabeceras
  if (cabeceraPublica === null) {
    return;
  }

  const cabeceraInquilino = document.getElementById('cabecera-inquilino');
  const cabeceraPropietario = document.getElementById('cabecera-propietario');
  const usuario = usuarioConectado();

  // Sin sesión se ve la pública
  let cabeceraQueSeVe = cabeceraPublica;
  if (usuario !== null && usuario.id_rol === 2 && cabeceraInquilino !== null) {
    cabeceraQueSeVe = cabeceraInquilino;
  } else if (usuario !== null && usuario.id_rol === 1 && cabeceraPropietario !== null) {
    cabeceraQueSeVe = cabeceraPropietario;
  }

  // Las demás se quitan de la página (las privadas repiten los id del menú de perfil)
  const cabeceras = [cabeceraPublica, cabeceraInquilino, cabeceraPropietario];
  for (let i = 0; i < cabeceras.length; i++) {
    if (cabeceras[i] !== null && cabeceras[i] !== cabeceraQueSeVe) {
      cabeceras[i].remove();
    }
  }

  cabeceraQueSeVe.hidden = false;
}

ponerCabeceraSegunElUsuario();


/* =====================================================================
   1. MENÚ FIJO QUE SE ENCOGE AL HACER SCROLL
   ===================================================================== */

// Cuando bajamos más de 80 px el header se encoge
function controlarMenu() {
  // La cabecera que se ve (en el catálogo y en la ficha hay una escondida)
  const cabecera = document.querySelector('header:not([hidden])');

  if (window.scrollY > 80) {
    cabecera.classList.add('reducido');
  } else if (window.scrollY < 20) {
    cabecera.classList.remove('reducido');
  }
}

window.addEventListener('scroll', controlarMenu);


/* =====================================================================
   2. FUNCIONES PARA MOSTRAR Y QUITAR ERRORES
   ===================================================================== */

// Muestra el error de un campo
function mostrarError(idCampo, idError, mensaje) {
  document.getElementById(idError).textContent = mensaje;
  document.getElementById(idCampo).classList.add('campo-error');
}

// Quita el mensaje y el borde rojo de un solo campo
function quitarError(idCampo) {
  document.getElementById('error-' + idCampo).textContent = '';
  document.getElementById(idCampo).classList.remove('campo-error');
}

// Quita los errores de un formulario
function limpiarErrores(formulario) {
  const errores = formulario.querySelectorAll('.error');
  for (let i = 0; i < errores.length; i++) {
    errores[i].textContent = '';
  }

  const camposConError = formulario.querySelectorAll('.campo-error');
  for (let i = 0; i < camposConError.length; i++) {
    camposConError[i].classList.remove('campo-error');
  }
}


/* =====================================================================
   3. FUNCIONES QUE COMPRUEBAN LOS DATOS
   ===================================================================== */

// Nombre y apellidos: mínimo 2 letras y sin números
function esNombreValido(texto) {
  if (texto.length < 2) {
    return false;
  }

  for (let i = 0; i < texto.length; i++) {
    const letra = texto.charAt(i);
    if (letra >= '0' && letra <= '9') {
      return false;
    }
  }

  return true;
}

// Correo: algo + @ + algo + punto + al menos 2 letras
function esEmailValido(texto) {
  const posicionArroba = texto.indexOf('@');
  const posicionUltimoPunto = texto.lastIndexOf('.');

  // No puede tener espacios
  if (texto.indexOf(' ') !== -1) {
    return false;
  }

  // Tiene que haber una @ y algo escrito antes
  if (posicionArroba < 1) {
    return false;
  }

  // Solo puede haber una @
  if (texto.indexOf('@', posicionArroba + 1) !== -1) {
    return false;
  }

  // Después de la @ tiene que haber algo, un punto y algo más
  if (posicionUltimoPunto < posicionArroba + 2) {
    return false;
  }

  // Después del último punto tiene que haber al menos 2 letras
  if (texto.length - posicionUltimoPunto - 1 < 2) {
    return false;
  }

  return true;
}

// DNI o NIE con la letra que les corresponde
function esDniValido(texto) {
  if (texto.length !== 9) {
    return false;
  }

  // Si es un NIE, la letra del principio se cambia por un número y a partir de ahí se comprueba igual que un DNI
  const primera = texto.charAt(0).toUpperCase();
  if (primera === 'X') {
    texto = '0' + texto.substring(1);
  } else if (primera === 'Y') {
    texto = '1' + texto.substring(1);
  } else if (primera === 'Z') {
    texto = '2' + texto.substring(1);
  }

  // Los 8 primeros caracteres tienen que ser números
  for (let i = 0; i < 8; i++) {
    const numero = texto.charAt(i);
    if (numero < '0' || numero > '9') {
      return false;
    }
  }

  // Letra de control del DNI
  const letrasOficiales = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const resto = parseInt(texto.substring(0, 8)) % 23;
  const letraCorrecta = letrasOficiales.charAt(resto);

  const letra = texto.charAt(8).toUpperCase();
  if (letra !== letraCorrecta) {
    return false;
  }

  return true;
}

// Teléfono: 9 cifras que empiecen por 6, 7, 8 o 9
function esTelefonoValido(texto) {
  // Quitamos los espacios: "600 00 00 00" pasa a ser "600000000"
  let numero = texto.split(' ').join('');

  // Quitamos el prefijo +34 si lo lleva
  if (numero.indexOf('+34') === 0) {
    numero = numero.substring(3);
  }

  if (numero.length !== 9) {
    return false;
  }

  // Todos los caracteres tienen que ser números
  for (let i = 0; i < 9; i++) {
    const cifra = numero.charAt(i);
    if (cifra < '0' || cifra > '9') {
      return false;
    }
  }

  // La primera cifra tiene que ser 6, 7, 8 o 9
  if (numero.charAt(0) < '6') {
    return false;
  }

  return true;
}

// Número mayor que 0
function esNumeroPositivo(texto) {
  if (texto === '' || isNaN(texto)) {
    return false;
  }

  return Number(texto) > 0;
}

// Número entero mayor que 0
function esEnteroPositivo(texto) {
  if (texto === '') {
    return false;
  }

  // Todos los caracteres tienen que ser cifras
  for (let i = 0; i < texto.length; i++) {
    const cifra = texto.charAt(i);
    if (cifra < '0' || cifra > '9') {
      return false;
    }
  }

  return parseInt(texto) > 0;
}


/* =====================================================================
   4. FORMULARIO DE REGISTRO
   ===================================================================== */

const formularioRegistro = document.getElementById('formulario-registro');

// Cuando la persona escribe en un campo
function quitarErrorAlEscribir(evento) {
  const campo = evento.target;
  quitarError(campo.id);

  // Si cambia la contraseña, el aviso "no coinciden" ya no vale
  if (campo.id === 'contrasena') {
    quitarError('confirmar-contrasena');
  }
}

// Cuando se elige una opción de tipo de usuario
function quitarErrorDelTipoDeUsuario() {
  document.getElementById('error-rol').textContent = '';
}

// Se ejecuta al pulsar el botón "Crear cuenta"
function validarRegistro(evento) {
  evento.preventDefault();

  // Campos del formulario
  const nombre = document.getElementById('nombre');
  const apellidos = document.getElementById('apellidos');
  const email = document.getElementById('email');
  const telefono = document.getElementById('telefono');
  const dni = document.getElementById('dni');
  const contrasena = document.getElementById('contrasena');
  const confirmarContrasena = document.getElementById('confirmar-contrasena');
  const opcionesRol = document.getElementsByName('rol');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioRegistro);

  // --- Nombre ---
  if (nombre.value.trim() === '') {
    mostrarError('nombre', 'error-nombre', 'El nombre es obligatorio.');
    if (primerError === null) {
      primerError = nombre;
    }
  } else if (esNombreValido(nombre.value.trim()) === false) {
    mostrarError('nombre', 'error-nombre', 'Introduce un nombre válido (mínimo 2 letras).');
    if (primerError === null) {
      primerError = nombre;
    }
  }

  // --- Apellidos ---
  if (apellidos.value.trim() === '') {
    mostrarError('apellidos', 'error-apellidos', 'Los apellidos son obligatorios.');
    if (primerError === null) {
      primerError = apellidos;
    }
  } else if (esNombreValido(apellidos.value.trim()) === false) {
    mostrarError('apellidos', 'error-apellidos', 'Introduce unos apellidos válidos (mínimo 2 letras).');
    if (primerError === null) {
      primerError = apellidos;
    }
  }

  // --- Correo electrónico ---
  if (email.value.trim() === '') {
    mostrarError('email', 'error-email', 'El correo electrónico es obligatorio.');
    if (primerError === null) {
      primerError = email;
    }
  } else if (esEmailValido(email.value.trim()) === false) {
    mostrarError('email', 'error-email', 'Introduce un correo válido, por ejemplo correo@ejemplo.com.');
    if (primerError === null) {
      primerError = email;
    }
  }

  // --- Teléfono (opcional) ---
  if (telefono.value.trim() !== '' && esTelefonoValido(telefono.value.trim()) === false) {
    mostrarError('telefono', 'error-telefono', 'Introduce un teléfono válido de 9 cifras.');
    if (primerError === null) {
      primerError = telefono;
    }
  }

  // --- DNI o NIE ---
  if (dni.value.trim() === '') {
    mostrarError('dni', 'error-dni', 'El DNI o NIE es obligatorio.');
    if (primerError === null) {
      primerError = dni;
    }
  } else if (esDniValido(dni.value.trim()) === false) {
    mostrarError('dni', 'error-dni', 'Escribe un DNI o NIE válido con su letra, por ejemplo 12345678Z o X1234567L.');
    if (primerError === null) {
      primerError = dni;
    }
  }

  // --- Contraseña (mínimo 6 caracteres) ---
  if (contrasena.value.length < 6) {
    mostrarError('contrasena', 'error-contrasena', 'La contraseña debe tener al menos 6 caracteres.');
    if (primerError === null) {
      primerError = contrasena;
    }
  }

  // --- Confirmar contraseña ---
  if (contrasena.value !== confirmarContrasena.value) {
    mostrarError('confirmar-contrasena', 'error-confirmar-contrasena', 'Las contraseñas no coinciden.');
    if (primerError === null) {
      primerError = confirmarContrasena;
    }
  }

  // --- Tipo de usuario ---
  let hayRolElegido = false;
  for (let i = 0; i < opcionesRol.length; i++) {
    if (opcionesRol[i].checked) {
      hayRolElegido = true;
    }
  }

  if (hayRolElegido === false) {
    document.getElementById('error-rol').textContent = 'Debes seleccionar un tipo de usuario.';
    if (primerError === null) {
      primerError = opcionesRol[0];
    }
  }

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien
  crearCuentaEnLaApi(nombre, apellidos, email, telefono, dni, contrasena, opcionesRol);
}

// Envía el registro a la API
async function crearCuentaEnLaApi(nombre, apellidos, email, telefono, dni, contrasena, opcionesRol) {
  let idRol = 2;
  for (let i = 0; i < opcionesRol.length; i++) {
    if (opcionesRol[i].checked && opcionesRol[i].value === 'propietario') {
      idRol = 1;
    }
  }

  // Mientras se espera, el botón cambia su texto
  const boton = document.getElementById('boton-registro');
  ponerBotonEsperando(boton, 'Creando cuenta...');
  ocultarMensajeFormulario('mensaje-registro');

  const respuesta = await enviarApi('/api/usuarios', {
    nombre: nombre.value.trim(),
    apellidos: apellidos.value.trim(),
    email: email.value.trim(),
    telefono: telefono.value.trim(),
    dni: dni.value.trim().toUpperCase(),
    password: contrasena.value,
    id_rol: idRol
  });

  if (respuesta.ok) {
    // Cuenta creada: se avisa y, al poco, se lleva a la página de iniciar sesión
    mostrarMensajeFormulario('mensaje-registro', 'Cuenta creada. Ahora puedes iniciar sesión.', 'info');
    formularioRegistro.reset();
    setTimeout(function () {
      window.location.href = 'login.html';
    }, 1500);
    return;
  }

  devolverBoton(boton);

  // Errores: sin conexión, correo o DNI repetidos u otro error
  const detalle = (respuesta.datos && respuesta.datos.error) ? respuesta.datos.error : '';
  if (respuesta.estado === 0) {
    mostrarMensajeFormulario('mensaje-registro', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en unos segundos.', 'error');
  } else if (detalle.indexOf('Duplicate entry') !== -1 && detalle.indexOf('email') !== -1) {
    mostrarMensajeFormulario('mensaje-registro', 'Ya existe una cuenta con ese correo electrónico.', 'error');
  } else if (detalle.indexOf('Duplicate entry') !== -1 && detalle.indexOf('dni') !== -1) {
    mostrarMensajeFormulario('mensaje-registro', 'Ya existe una cuenta con ese DNI o NIE.', 'error');
  } else {
    mostrarMensajeFormulario('mensaje-registro', 'No se ha podido crear la cuenta. Inténtalo de nuevo más tarde.', 'error');
  }
}

// Solo en el registro
if (formularioRegistro) {
  const idsDeLosCampos = ['nombre', 'apellidos', 'email', 'telefono', 'dni', 'contrasena', 'confirmar-contrasena'];
  for (let i = 0; i < idsDeLosCampos.length; i++) {
    document.getElementById(idsDeLosCampos[i]).addEventListener('input', quitarErrorAlEscribir);
  }

  const opcionesRolDelRegistro = document.getElementsByName('rol');
  for (let i = 0; i < opcionesRolDelRegistro.length; i++) {
    opcionesRolDelRegistro[i].addEventListener('change', quitarErrorDelTipoDeUsuario);
  }

  formularioRegistro.addEventListener('submit', validarRegistro);
}


/* =====================================================================
   5. FORMULARIO DE LOGIN
   ===================================================================== */

const formularioLogin = document.getElementById('formulario-login');

// Cuando la persona escribe en un campo
function quitarErrorAlEscribirEnLogin(evento) {
  const campo = evento.target;
  quitarError(campo.id);
}

// Se ejecuta al pulsar el botón "Entrar"
function validarLogin(evento) {
  evento.preventDefault();

  const email = document.getElementById('email-login');
  const contrasena = document.getElementById('contrasena-login');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioLogin);

  // --- Correo electrónico ---
  if (email.value.trim() === '') {
    mostrarError('email-login', 'error-email-login', 'El correo electrónico es obligatorio.');
    if (primerError === null) {
      primerError = email;
    }
  }

  // --- Contraseña ---
  if (contrasena.value.trim() === '') {
    mostrarError('contrasena-login', 'error-contrasena-login', 'La contraseña es obligatoria.');
    if (primerError === null) {
      primerError = contrasena;
    }
  }

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien
  iniciarSesionEnLaApi(email.value.trim(), contrasena.value);
}

// Envía el correo y la contraseña a la API
async function iniciarSesionEnLaApi(email, contrasena) {
  // Mientras se espera, el botón cambia su texto
  const boton = document.getElementById('boton-login');
  ponerBotonEsperando(boton, 'Entrando...');
  ocultarMensajeFormulario('mensaje-login');

  const respuesta = await enviarApi('/api/login', { email: email, password: contrasena });

  if (respuesta.ok && respuesta.datos && respuesta.datos.usuario) {
    const usuario = respuesta.datos.usuario;
    guardarUsuario(usuario);

    // Si venía de "Solicitar alquiler", una inquilina vuelve al formulario de ese piso
    const pisoParaVolver = sacarPisoParaVolver();

    if (usuario.id_rol === 1) {
      window.location.href = 'dashboard-propietario.html';
    } else if (usuario.id_rol === 2 && pisoParaVolver !== null) {
      window.location.href = pisoParaVolver;
    } else if (usuario.id_rol === 2) {
      window.location.href = 'dashboard-inquilino.html';
    } else {
      window.location.href = 'index.html';
    }
    return;
  }

  devolverBoton(boton);

  // Errores: datos incorrectos, sin conexión u otro error del servidor
  if (respuesta.estado === 401 || respuesta.estado === 400) {
    mostrarMensajeFormulario('mensaje-login', 'El correo o la contraseña no son correctos.', 'error');
  } else if (respuesta.estado === 0) {
    mostrarMensajeFormulario('mensaje-login', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en unos segundos.', 'error');
  } else {
    mostrarMensajeFormulario('mensaje-login', 'Ha habido un problema al iniciar sesión. Inténtalo de nuevo más tarde.', 'error');
  }
}

// Solo en el login
if (formularioLogin) {
  document.getElementById('email-login').addEventListener('input', quitarErrorAlEscribirEnLogin);
  document.getElementById('contrasena-login').addEventListener('input', quitarErrorAlEscribirEnLogin);

  formularioLogin.addEventListener('submit', validarLogin);
}


/* =====================================================================
   6. PANELES (DASHBOARDS)
   ===================================================================== */

// Panel del propietario
const dashboardPropietario = document.getElementById('dashboard-propietario');

if (dashboardPropietario) {
  // Por implementar
}

// Panel del inquilino
const dashboardInquilino = document.getElementById('dashboard-inquilino');

if (dashboardInquilino) {
  // Por implementar
}


/* =====================================================================
   7. CATÁLOGO DE INMUEBLES (FILTROS)
   ===================================================================== */

const cuadriculaInmuebles = document.getElementById('cuadricula-inmuebles');
const botonFiltrar = document.getElementById('boton-filtrar');
const botonLimpiar = document.getElementById('boton-limpiar');
const filtroCiudad = document.getElementById('filtro-ciudad');
const filtroPrecioMin = document.getElementById('filtro-precio-min');
const filtroPrecioMax = document.getElementById('filtro-precio-max');
const textoResultados = document.getElementById('texto-resultados');
const sinResultados = document.getElementById('sin-resultados');
// Tarjetas del catálogo
let tarjetas = document.querySelectorAll('.tarjeta-inmueble');

// Enseña solo las tarjetas que cumplen los filtros
function filtrar() {
  const ciudad = filtroCiudad.value;

  // Si el precio mínimo está vacío vale 0
  let precioMin = 0;
  if (filtroPrecioMin.value !== '') {
    precioMin = parseInt(filtroPrecioMin.value);
  }

  let precioMax = Infinity;
  if (filtroPrecioMax.value !== '') {
    precioMax = parseInt(filtroPrecioMax.value);
  }

  let visibles = 0;

  for (let i = 0; i < tarjetas.length; i++) {
    const tarjeta = tarjetas[i];
    const ciudadTarjeta = tarjeta.getAttribute('data-ciudad');
    const precioTarjeta = parseInt(tarjeta.getAttribute('data-precio'));

    const coincideCiudad = (ciudad === '' || ciudadTarjeta === ciudad);
    const coincidePrecio = (precioTarjeta >= precioMin && precioTarjeta <= precioMax);
    // Los inmuebles alquilados no se enseñan nunca
    const estaDisponible = (tarjeta.getAttribute('data-estado') !== 'alquilado');

    if (coincideCiudad && coincidePrecio && estaDisponible) {
      tarjeta.style.display = 'block';
      visibles++;
    } else {
      tarjeta.style.display = 'none';
    }
  }

  // Texto "Mostrando X resultados"
  if (visibles === 1) {
    textoResultados.textContent = 'Mostrando 1 resultado';
  } else {
    textoResultados.textContent = 'Mostrando ' + visibles + ' resultados';
  }

  // Mensaje de "sin resultados"
  if (visibles === 0) {
    sinResultados.style.display = 'block';
  } else {
    sinResultados.style.display = 'none';
  }
}

// Limpia los filtros
function limpiar() {
  filtroCiudad.value = '';
  filtroPrecioMin.value = '';
  filtroPrecioMax.value = '';
  filtrar();
}

// Crea la tarjeta de un inmueble con los datos que devuelve la API
function crearTarjetaInmueble(inmueble) {
  const tarjeta = document.createElement('div');
  tarjeta.className = 'tarjeta-inmueble';
  tarjeta.setAttribute('data-ciudad', inmueble.ciudad.toLowerCase());
  tarjeta.setAttribute('data-precio', Math.round(Number(inmueble.precio)));
  tarjeta.setAttribute('data-estado', inmueble.estado);

  const imagen = document.createElement('img');
  imagen.className = 'imagen-inmueble';
  imagen.src = fotoDeLaApi(inmueble.imagen);
  imagen.alt = inmueble.texto_imagen || inmueble.titulo;

  const info = document.createElement('div');
  info.className = 'info-inmueble';

  const titulo = document.createElement('h3');
  titulo.textContent = inmueble.titulo;

  const ubicacion = document.createElement('p');
  ubicacion.className = 'ubicacion';
  ubicacion.textContent = inmueble.ciudad;

  // "2 hab
  const detalles = document.createElement('p');
  detalles.className = 'detalles';
  let textoBanos = inmueble.banos + ' baños';
  if (inmueble.banos === 1) {
    textoBanos = '1 baño';
  }
  detalles.textContent = inmueble.habitaciones + ' hab. · ' + textoBanos + ' · ' + inmueble.superficie + ' m²';

  const precio = document.createElement('p');
  precio.className = 'precio';
  precio.textContent = precioDeLaApi(inmueble.precio) + ' € / mes';

  const enlace = document.createElement('a');
  enlace.className = 'boton boton-secundario';
  enlace.href = 'detalle-inmueble.html?id=' + inmueble.id_inmueble;
  enlace.textContent = 'Ver inmueble';

  info.appendChild(titulo);
  info.appendChild(ubicacion);
  info.appendChild(detalles);
  info.appendChild(precio);
  info.appendChild(enlace);
  tarjeta.appendChild(imagen);
  tarjeta.appendChild(info);
  return tarjeta;
}

// Pide los inmuebles a la API y cambia las tarjetas de prueba por las de la base de datos
async function cargarCatalogoDeLaApi() {
  const respuesta = await pedirApi('/api/inmuebles');
  if (respuesta.ok === false || Array.isArray(respuesta.datos) === false) {
    return;
  }

  cuadriculaInmuebles.innerHTML = '';
  for (let i = 0; i < respuesta.datos.length; i++) {
    cuadriculaInmuebles.appendChild(crearTarjetaInmueble(respuesta.datos[i]));
  }

  // Se vuelven a buscar las tarjetas y se aplican los filtros
  tarjetas = document.querySelectorAll('.tarjeta-inmueble');
  filtrar();
}

// Solo se activa si la página actual es el catálogo
if (cuadriculaInmuebles) {
  botonFiltrar.addEventListener('click', filtrar);
  botonLimpiar.addEventListener('click', limpiar);
  filtrar();
  cargarCatalogoDeLaApi();
}


/* =====================================================================
   8. DETALLE DE INMUEBLE
   ===================================================================== */

const detalleInmueble = document.getElementById('detalle-inmueble');

// Lista de inmuebles
const listaInmuebles = [
  {
    id: 1,
    titulo: 'Ático luminoso con terraza en Salamanca',
    ciudad: 'Madrid',
    direccion: 'Calle de Velázquez, 84, 5º B',
    imagen: '../IMG/piso_salamanca.jpg',
    textoImagen: 'Salón luminoso con salida a terraza en el barrio de Salamanca',
    fotos: [
      { src: '../IMG/piso_salamanca.jpg', texto: 'Salón luminoso con salida a terraza en el barrio de Salamanca' },
      { src: '../IMG/piso_salamanca-2.jpg', texto: 'Dormitorio del ático de Salamanca' },
      { src: '../IMG/piso_salamanca-3.jpg', texto: 'Cocina y comedor del ático de Salamanca' },
      { src: '../IMG/piso_salamanca-4.jpg', texto: 'Baño del ático de Salamanca' }
    ],
    habitaciones: 2,
    banos: 2,
    superficie: 85,
    precio: '1.650',
    fianza: '1.650',
    disponibilidad: 'Inmediata',
    estado: 'disponible',
    descripcion: 'Ático exterior recién reformado con terraza privada de 15 m², mucha luz natural y excelente comunicación con metro y autobuses.',
    caracteristicas: ['Amueblado', 'Ascensor', 'Calefacción', 'Aire acondicionado', 'Transporte cercano', 'Terraza'],
    casillas: ['amueblado', 'ascensor', 'calefaccion', 'aire', 'transporte', 'terraza']
  },
  {
    id: 2,
    titulo: 'Piso moderno reformado en Eixample',
    ciudad: 'Barcelona',
    direccion: 'Carrer d\'Enric Granados, 42, 3º 1ª',
    imagen: '../IMG/piso_eixample.jpg',
    textoImagen: 'Comedor moderno con detalles de finca clásica en Eixample',
    fotos: [
      { src: '../IMG/piso_eixample.jpg', texto: 'Comedor moderno con detalles de finca clásica en Eixample' },
      { src: '../IMG/piso_eixample-2.jpg', texto: 'Dormitorio del piso de Eixample' },
      { src: '../IMG/piso_eixample-3.jpg', texto: 'Cocina del piso de Eixample' },
      { src: '../IMG/piso_eixample-4.jpg', texto: 'Baño del piso de Eixample' }
    ],
    habitaciones: 3,
    banos: 2,
    superficie: 95,
    precio: '1.450',
    fianza: '1.450',
    disponibilidad: '01/12/2026',
    estado: 'disponible',
    descripcion: 'Vivienda amplia en finca clásica con ascensor, suelo de parquet, aire acondicionado y calefacción por radiadores.',
    caracteristicas: ['Ascensor', 'Calefacción', 'Aire acondicionado', 'Transporte cercano'],
    casillas: ['ascensor', 'calefaccion', 'aire', 'transporte']
  },
  {
    id: 3,
    titulo: 'Apartamento céntrico junto a Ruzafa',
    ciudad: 'Valencia',
    direccion: 'Calle de Cuba, 19, 2º A',
    imagen: '../IMG/piso_ruzafa.jpg',
    textoImagen: 'Apartamento céntrico amueblado cerca de Ruzafa en Valencia',
    fotos: [
      { src: '../IMG/piso_ruzafa.jpg', texto: 'Apartamento céntrico amueblado cerca de Ruzafa en Valencia' },
      { src: '../IMG/piso_ruzafa-2.jpg', texto: 'Zona de dormir del apartamento de Ruzafa' },
      { src: '../IMG/piso_ruzafa-3.jpg', texto: 'Comedor y entrada del apartamento de Ruzafa' },
      { src: '../IMG/piso_ruzafa-4.jpg', texto: 'Ventanales del apartamento de Ruzafa' }
    ],
    habitaciones: 2,
    banos: 1,
    superficie: 70,
    precio: '980',
    fianza: '980',
    disponibilidad: 'Inmediata',
    estado: 'alquilado',
    descripcion: 'Apartamento funcional y acogedor a pocos minutos de Ruzafa y del centro, ideal para teletrabajo o pareja.',
    caracteristicas: ['Amueblado', 'Ascensor', 'Aire acondicionado', 'Transporte cercano'],
    casillas: ['amueblado', 'ascensor', 'aire', 'transporte']
  },
  {
    id: 4,
    titulo: 'Vivienda exterior tranquila en Nervión',
    ciudad: 'Sevilla',
    direccion: 'Avenida Eduardo Dato, 55, 4º C',
    imagen: '../IMG/piso_nervion.jpg',
    textoImagen: 'Dormitorio luminoso y exterior en Nervión, Sevilla',
    fotos: [
      { src: '../IMG/piso_nervion.jpg', texto: 'Dormitorio luminoso y exterior en Nervión, Sevilla' },
      { src: '../IMG/piso_nervion-2.jpg', texto: 'Terraza con vistas despejadas de la vivienda de Nervión' },
      { src: '../IMG/piso_nervion-3.jpg', texto: 'Cocina y comedor de la vivienda de Nervión' },
      { src: '../IMG/piso_nervion-4.jpg', texto: 'Baño de la vivienda de Nervión' }
    ],
    habitaciones: 2,
    banos: 1,
    superficie: 78,
    precio: '890',
    fianza: '890',
    disponibilidad: '15/12/2026',
    estado: 'disponible',
    descripcion: 'Piso exterior muy tranquilo con vistas despejadas, aire acondicionado y parada de metro a 3 minutos.',
    caracteristicas: ['Amueblado', 'Ascensor', 'Aire acondicionado', 'Transporte cercano', 'Terraza'],
    casillas: ['amueblado', 'ascensor', 'aire', 'transporte', 'terraza']
  }
];

// Busca un inmueble por su número
function buscarInmueble(id) {
  for (let i = 0; i < listaInmuebles.length; i++) {
    if (listaInmuebles[i].id === id) {
      return listaInmuebles[i];
    }
  }
  return null;
}

// Busca en la API un inmueble que no está en la lista de prueba y lo devuelve con los mismos campos que la lista
async function buscarInmuebleEnLaApi(id) {
  const respuesta = await pedirApi('/api/inmuebles');
  if (respuesta.ok === false || Array.isArray(respuesta.datos) === false) {
    return null;
  }
  for (let i = 0; i < respuesta.datos.length; i++) {
    const dato = respuesta.datos[i];
    if (dato.id_inmueble === id) {
      const foto = fotoDeLaApi(dato.imagen);
      const textoFoto = dato.texto_imagen || dato.titulo;
      return {
        id: dato.id_inmueble,
        titulo: dato.titulo,
        ciudad: dato.ciudad,
        direccion: dato.direccion,
        imagen: foto,
        textoImagen: textoFoto,
        fotos: [{ src: foto, texto: textoFoto }],
        habitaciones: dato.habitaciones,
        banos: dato.banos,
        superficie: dato.superficie,
        precio: precioDeLaApi(dato.precio),
        fianza: precioDeLaApi(dato.fianza),
        disponibilidad: dato.disponibilidad,
        estado: dato.estado,
        descripcion: dato.descripcion,
        caracteristicas: [],
        casillas: []
      };
    }
  }
  return null;
}

// Busca un inmueble juntando las dos fuentes
async function buscarInmuebleCompleto(id) {
  const dePrueba = buscarInmueble(id);
  const deLaApi = await buscarInmuebleEnLaApi(id);

  if (deLaApi === null) {
    return dePrueba;
  }
  if (dePrueba === null) {
    return deLaApi;
  }

  // Si está en las dos, se juntan los datos
  const campos = ['titulo', 'ciudad', 'direccion', 'precio', 'fianza', 'habitaciones', 'banos', 'superficie', 'descripcion', 'estado'];
  const inmueble = Object.assign({}, dePrueba);
  for (let i = 0; i < campos.length; i++) {
    inmueble[campos[i]] = deLaApi[campos[i]];
  }
  return inmueble;
}

// --- Carrusel de fotos de la ficha ---
// Fotos del inmueble y foto que se ve
let fotosCarrusel = [];
let fotoActual = 0;

// Enseña la foto número "numero"
function mostrarFoto(numero) {
  if (numero >= fotosCarrusel.length) {
    numero = 0;
  }
  if (numero < 0) {
    numero = fotosCarrusel.length - 1;
  }
  fotoActual = numero;

  const imagen = document.getElementById('detalle-imagen');
  imagen.src = fotosCarrusel[numero].src;
  imagen.alt = fotosCarrusel[numero].texto;

  // Contador "2 / 4"
  document.getElementById('carrusel-contador').textContent = (numero + 1) + ' / ' + fotosCarrusel.length;

  // Se marca el punto de la foto que se ve
  const puntos = document.querySelectorAll('.carrusel-punto');
  for (let i = 0; i < puntos.length; i++) {
    if (i === numero) {
      puntos[i].classList.add('activo');
      puntos[i].setAttribute('aria-current', 'true');
    } else {
      puntos[i].classList.remove('activo');
      puntos[i].removeAttribute('aria-current');
    }
  }
}

// Prepara el carrusel con las fotos del inmueble
function iniciarCarrusel(fotos) {
  fotosCarrusel = fotos;

  // Si solo hay una foto no hacen falta flechas
  if (fotos.length < 2) {
    document.getElementById('carrusel').classList.add('una-foto');
    mostrarFoto(0);
    return;
  }

  // Un botón por cada foto; al pulsarlo se va a esa foto
  const contenedorPuntos = document.getElementById('carrusel-puntos');
  for (let i = 0; i < fotos.length; i++) {
    const punto = document.createElement('button');
    punto.type = 'button';
    punto.className = 'carrusel-punto';
    punto.setAttribute('aria-label', 'Ver la foto ' + (i + 1));
    punto.addEventListener('click', function () {
      mostrarFoto(i);
    });
    contenedorPuntos.appendChild(punto);
  }

  // Flechas
  document.getElementById('carrusel-anterior').addEventListener('click', function () {
    mostrarFoto(fotoActual - 1);
  });
  document.getElementById('carrusel-siguiente').addEventListener('click', function () {
    mostrarFoto(fotoActual + 1);
  });

  // Teclas ← y →
  document.addEventListener('keydown', function (evento) {
    const escribiendo = evento.target.tagName === 'INPUT' || evento.target.tagName === 'TEXTAREA';
    if (escribiendo || document.body.classList.contains('aviso-abierto')) {
      return;
    }
    if (evento.key === 'ArrowLeft') {
      mostrarFoto(fotoActual - 1);
    }
    if (evento.key === 'ArrowRight') {
      mostrarFoto(fotoActual + 1);
    }
  });

  // Deslizar el dedo en el móvil
  const carrusel = document.getElementById('carrusel');
  let inicioToque = 0;
  carrusel.addEventListener('touchstart', function (evento) {
    inicioToque = evento.changedTouches[0].clientX;
  });
  carrusel.addEventListener('touchend', function (evento) {
    const recorrido = evento.changedTouches[0].clientX - inicioToque;
    if (recorrido > 40) {
      mostrarFoto(fotoActual - 1);
    }
    if (recorrido < -40) {
      mostrarFoto(fotoActual + 1);
    }
  });

  // Precarga de las fotos
  for (let i = 0; i < fotos.length; i++) {
    const precarga = new Image();
    precarga.src = fotos[i].src;
  }

  mostrarFoto(0);
}

// Rellena la ficha del inmueble
async function mostrarDetalle() {
  const parametros = new URLSearchParams(window.location.search);
  const id = parseInt(parametros.get('id'));

  // Si entra un propietario, el enlace de arriba vuelve a "Mis inmuebles"
  const usuario = usuarioConectado();
  const esPropietario = usuario !== null && usuario.id_rol === 1;
  if (esPropietario) {
    const enlaceVolver = document.getElementById('detalle-volver');
    enlaceVolver.href = 'mis-inmuebles.html';
    enlaceVolver.textContent = '← Volver a Mis inmuebles';
  }

  const inmueble = await buscarInmuebleCompleto(id);

  // Si no existe: se esconde el contenido y se enseña el mensaje
  if (inmueble === null) {
    document.getElementById('detalle-contenido').style.display = 'none';
    document.getElementById('detalle-no-encontrado').style.display = 'block';
    return;
  }

  // Título de la pestaña del navegador
  document.title = 'AlquiTech – ' + inmueble.titulo;

  // Título, ubicación, fotos y descripción
  document.getElementById('detalle-titulo').textContent = inmueble.titulo;
  document.getElementById('detalle-ubicacion').textContent = inmueble.ciudad;
  iniciarCarrusel(inmueble.fotos);
  document.getElementById('detalle-descripcion').textContent = inmueble.descripcion;

  // Tarjeta de precio
  document.getElementById('detalle-precio').textContent = inmueble.precio + ' € / mes';
  document.getElementById('detalle-habitaciones').textContent = inmueble.habitaciones;
  document.getElementById('detalle-banos').textContent = inmueble.banos;
  document.getElementById('detalle-superficie').textContent = inmueble.superficie + ' m²';
  document.getElementById('detalle-fianza').textContent = inmueble.fianza + ' €';
  document.getElementById('detalle-disponibilidad').textContent = inmueble.disponibilidad;

  // Enlace de "Solicitar alquiler": sin sesión se queda en login.html (el enlace del HTML)
  const paginaSolicitud = 'solicitar-alquiler.html?id=' + inmueble.id;
  if (usuarioConectado() !== null) {
    document.getElementById('detalle-solicitar').href = paginaSolicitud;
  } else {
    // Se recuerda el piso para volver a él después de iniciar sesión
    document.getElementById('detalle-solicitar').addEventListener('click', function () {
      guardarPisoParaVolver(paginaSolicitud);
    });
  }

  // El propietario no solicita ni se registra: en su lugar ve "Editar inmueble"
  if (esPropietario) {
    document.getElementById('detalle-solicitar').hidden = true;
    document.getElementById('detalle-registro').hidden = true;
    const botonEditar = document.getElementById('detalle-editar');
    botonEditar.href = 'editar-inmueble.html?id=' + inmueble.id;
    botonEditar.hidden = false;
  }

  // Si el inmueble ya está alquilado no se puede solicitar
  if (inmueble.estado === 'alquilado') {
    document.getElementById('detalle-solicitar').hidden = true;
    document.getElementById('detalle-registro').hidden = true;
    document.getElementById('detalle-alquilado').hidden = false;
    document.getElementById('detalle-disponibilidad').textContent = 'No disponible (alquilado)';
  }

  // Lista de características: se crea un <li> por cada una
  const lista = document.getElementById('detalle-caracteristicas');
  for (let i = 0; i < inmueble.caracteristicas.length; i++) {
    const elemento = document.createElement('li');
    elemento.textContent = inmueble.caracteristicas[i];
    lista.appendChild(elemento);
  }

  // Los inmuebles publicados desde la web todavía no tienen características guardadas
  if (inmueble.caracteristicas.length === 0) {
    const elemento = document.createElement('li');
    elemento.textContent = 'Sin características indicadas';
    lista.appendChild(elemento);
  }
}

// Solo se activa si la página actual es el detalle de inmueble
if (detalleInmueble) {
  mostrarDetalle();
}


/* =====================================================================
   9. FORMULARIO DE PUBLICAR INMUEBLE
   ===================================================================== */

const formularioPublicar = document.getElementById('formulario-publicar');

// Cuando la persona escribe o elige algo en un campo
function quitarErrorAlEscribirEnPublicar(evento) {
  quitarError(evento.target.id);
}

// Comprueba los campos del formulario de un inmueble
function comprobarDatosInmueble(formulario, fotoObligatoria) {
  // Campos del formulario
  const titulo = document.getElementById('titulo');
  const ciudad = document.getElementById('ciudad');
  const direccion = document.getElementById('direccion');
  const precio = document.getElementById('precio');
  const fianza = document.getElementById('fianza');
  const habitaciones = document.getElementById('habitaciones');
  const banos = document.getElementById('banos');
  const superficie = document.getElementById('superficie');
  const descripcion = document.getElementById('descripcion');
  const foto = document.getElementById('foto');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formulario);

  // --- Título (mínimo 5 caracteres) ---
  if (titulo.value.trim() === '') {
    mostrarError('titulo', 'error-titulo', 'El título es obligatorio.');
    if (primerError === null) {
      primerError = titulo;
    }
  } else if (titulo.value.trim().length < 5) {
    mostrarError('titulo', 'error-titulo', 'El título debe tener al menos 5 caracteres.');
    if (primerError === null) {
      primerError = titulo;
    }
  }

  // --- Ciudad (hay que elegir una) ---
  if (ciudad.value === '') {
    mostrarError('ciudad', 'error-ciudad', 'Selecciona una ciudad.');
    if (primerError === null) {
      primerError = ciudad;
    }
  }

  // --- Dirección (mínimo 5 caracteres) ---
  if (direccion.value.trim() === '') {
    mostrarError('direccion', 'error-direccion', 'La dirección es obligatoria.');
    if (primerError === null) {
      primerError = direccion;
    }
  } else if (direccion.value.trim().length < 5) {
    mostrarError('direccion', 'error-direccion', 'Escribe la dirección completa.');
    if (primerError === null) {
      primerError = direccion;
    }
  }

  // --- Precio (número mayor que 0) ---
  if (precio.value.trim() === '') {
    mostrarError('precio', 'error-precio', 'El precio es obligatorio.');
    if (primerError === null) {
      primerError = precio;
    }
  } else if (esNumeroPositivo(precio.value.trim()) === false) {
    mostrarError('precio', 'error-precio', 'Introduce un precio mayor que 0.');
    if (primerError === null) {
      primerError = precio;
    }
  }

  // --- Fianza (número mayor que 0) ---
  if (fianza.value.trim() === '') {
    mostrarError('fianza', 'error-fianza', 'La fianza es obligatoria.');
    if (primerError === null) {
      primerError = fianza;
    }
  } else if (esNumeroPositivo(fianza.value.trim()) === false) {
    mostrarError('fianza', 'error-fianza', 'Introduce una fianza mayor que 0.');
    if (primerError === null) {
      primerError = fianza;
    }
  }

  // --- Habitaciones (número entero, mínimo 1) ---
  if (habitaciones.value.trim() === '') {
    mostrarError('habitaciones', 'error-habitaciones', 'Indica las habitaciones.');
    if (primerError === null) {
      primerError = habitaciones;
    }
  } else if (esEnteroPositivo(habitaciones.value.trim()) === false) {
    mostrarError('habitaciones', 'error-habitaciones', 'Escribe un número entero (mínimo 1).');
    if (primerError === null) {
      primerError = habitaciones;
    }
  }

  // --- Baños (número entero, mínimo 1) ---
  if (banos.value.trim() === '') {
    mostrarError('banos', 'error-banos', 'Indica los baños.');
    if (primerError === null) {
      primerError = banos;
    }
  } else if (esEnteroPositivo(banos.value.trim()) === false) {
    mostrarError('banos', 'error-banos', 'Escribe un número entero (mínimo 1).');
    if (primerError === null) {
      primerError = banos;
    }
  }

  // --- Superficie (número mayor que 0) ---
  if (superficie.value.trim() === '') {
    mostrarError('superficie', 'error-superficie', 'Indica la superficie.');
    if (primerError === null) {
      primerError = superficie;
    }
  } else if (esNumeroPositivo(superficie.value.trim()) === false) {
    mostrarError('superficie', 'error-superficie', 'Introduce una superficie mayor que 0.');
    if (primerError === null) {
      primerError = superficie;
    }
  }

  // --- Descripción (mínimo 20 caracteres) ---
  if (descripcion.value.trim() === '') {
    mostrarError('descripcion', 'error-descripcion', 'La descripción es obligatoria.');
    if (primerError === null) {
      primerError = descripcion;
    }
  } else if (descripcion.value.trim().length < 20) {
    mostrarError('descripcion', 'error-descripcion', 'La descripción debe tener al menos 20 caracteres.');
    if (primerError === null) {
      primerError = descripcion;
    }
  }

  // --- Foto ---
  if (foto.files.length === 0) {
    // No se ha elegido ningún archivo
    if (fotoObligatoria) {
      mostrarError('foto', 'error-foto', 'Selecciona una foto del inmueble.');
      if (primerError === null) {
        primerError = foto;
      }
    }
  } else if (foto.files[0].type.indexOf('image/') !== 0) {
    mostrarError('foto', 'error-foto', 'El archivo tiene que ser una imagen.');
    if (primerError === null) {
      primerError = foto;
    }
  }

  return primerError;
}

// Se ejecuta al pulsar el botón "Publicar inmueble"
function validarPublicar(evento) {
  evento.preventDefault();

  const primerError = comprobarDatosInmueble(formularioPublicar, true);

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien, se envía el inmueble a la API
  publicarInmuebleEnLaApi();
}

// Envía el inmueble a la API y lleva a "Mis inmuebles"
async function publicarInmuebleEnLaApi() {
  const boton = document.getElementById('boton-publicar');
  const usuario = usuarioConectado();

  // Solo puede publicar un propietario que haya iniciado sesión
  if (usuario === null || usuario.id_rol !== 1) {
    mostrarMensajeFormulario('mensaje-publicar', 'Para publicar un inmueble tienes que iniciar sesión como propietario.', 'error');
    return;
  }

  // La ciudad se envía con su nombre
  const ciudad = document.getElementById('ciudad');
  const nombreCiudad = ciudad.options[ciudad.selectedIndex].text;

  // Datos que pide la API (con foto genérica: la API aún no recibe archivos)
  const datos = {
    id_propietario: usuario.id_usuario,
    titulo: document.getElementById('titulo').value.trim(),
    ciudad: nombreCiudad,
    direccion: document.getElementById('direccion').value.trim(),
    precio: Number(document.getElementById('precio').value.trim()),
    fianza: Number(document.getElementById('fianza').value.trim()),
    habitaciones: Number(document.getElementById('habitaciones').value.trim()),
    banos: Number(document.getElementById('banos').value.trim()),
    superficie: Number(document.getElementById('superficie').value.trim()),
    descripcion: document.getElementById('descripcion').value.trim(),
    imagen: 'img/inmuebles/sin-foto.jpg'
  };

  // Mientras se espera, el botón cambia su texto
  ponerBotonEsperando(boton, 'Publicando...');
  ocultarMensajeFormulario('mensaje-publicar');

  const respuesta = await enviarApi('/api/inmuebles', datos);

  if (respuesta.ok) {
    // Guardado: se avisa y, tras un momento, se va a "Mis inmuebles", donde ya aparece
    mostrarMensajeFormulario('mensaje-publicar', 'Inmueble publicado. De momento se muestra con una foto genérica.', 'info');
    formularioPublicar.reset();
    setTimeout(function () {
      window.location.href = 'mis-inmuebles.html';
    }, 1500);
    return;
  }

  // Si algo falla, se explica el problema
  devolverBoton(boton);
  if (respuesta.estado === 0) {
    mostrarMensajeFormulario('mensaje-publicar', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en un momento.', 'error');
  } else {
    mostrarMensajeFormulario('mensaje-publicar', 'No se ha podido publicar el inmueble. Revisa los datos e inténtalo de nuevo.', 'error');
  }
}

// Solo en publicar inmueble
if (formularioPublicar) {
  const idsDeLosCamposPublicar = ['titulo', 'ciudad', 'direccion', 'precio', 'fianza', 'habitaciones', 'banos', 'superficie', 'descripcion', 'foto'];
  for (let i = 0; i < idsDeLosCamposPublicar.length; i++) {
    const campo = document.getElementById(idsDeLosCamposPublicar[i]);
    campo.addEventListener('input', quitarErrorAlEscribirEnPublicar);
    campo.addEventListener('change', quitarErrorAlEscribirEnPublicar);
  }

  formularioPublicar.addEventListener('submit', validarPublicar);
}


/* =====================================================================
   10. MIS INMUEBLES (LISTADO DEL PROPIETARIO)
   ===================================================================== */

const misInmuebles = document.getElementById('mis-inmuebles');

// Si la tabla no tiene ninguna fila
function comprobarSiHayInmuebles() {
  const filas = document.querySelectorAll('#cuerpo-tabla-inmuebles tr');

  if (filas.length === 0) {
    document.getElementById('seccion-tabla-inmuebles').style.display = 'none';
    document.getElementById('sin-inmuebles').style.display = 'block';
  }
}

// --- Inmuebles del propietario conectado (desde la API) ---
// Se usan en "Mis inmuebles" y en el panel del propietario

// Crea una celda con un texto
function crearCelda(texto) {
  const celda = document.createElement('td');
  celda.textContent = texto;
  return celda;
}

// Crea un enlace con su texto y su dirección
function crearEnlace(texto, direccion) {
  const enlace = document.createElement('a');
  enlace.textContent = texto;
  enlace.href = direccion;
  return enlace;
}

// Crea la fila de un inmueble de la API
function crearFilaMiInmueble(inmueble, conFoto) {
  const fila = document.createElement('tr');

  if (conFoto) {
    const celdaFoto = document.createElement('td');
    const foto = document.createElement('img');
    foto.className = 'miniatura-inmueble';
    foto.src = fotoDeLaApi(inmueble.imagen);
    foto.alt = inmueble.titulo;
    celdaFoto.appendChild(foto);
    fila.appendChild(celdaFoto);
  }

  fila.appendChild(crearCelda(inmueble.titulo));
  fila.appendChild(crearCelda(inmueble.ciudad));
  fila.appendChild(crearCelda(precioDeLaApi(inmueble.precio) + ' €'));

  // Estado: "Alquilado" en verde o "Disponible" con contorno
  const celdaEstado = document.createElement('td');
  const insignia = document.createElement('span');
  if (inmueble.estado === 'alquilado') {
    insignia.className = 'insignia insignia-ok';
    insignia.textContent = 'Alquilado';
  } else {
    insignia.className = 'insignia insignia-contorno';
    insignia.textContent = 'Disponible';
  }
  celdaEstado.appendChild(insignia);
  fila.appendChild(celdaEstado);

  // Acciones: Ver, Editar y, si está disponible, Solicitudes
  const celdaAcciones = document.createElement('td');
  celdaAcciones.appendChild(crearEnlace('Ver', 'detalle-inmueble.html?id=' + inmueble.id_inmueble));
  celdaAcciones.appendChild(crearEnlace('Editar', 'editar-inmueble.html?id=' + inmueble.id_inmueble));
  if (inmueble.estado !== 'alquilado') {
    celdaAcciones.appendChild(crearEnlace('Solicitudes', 'solicitudes-propietario.html'));
  }
  fila.appendChild(celdaAcciones);

  return fila;
}

// Crea una fila con un solo texto que ocupa toda la tabla
function crearFilaAviso(texto, columnas) {
  const fila = document.createElement('tr');
  const celda = crearCelda(texto);
  celda.colSpan = columnas;
  fila.appendChild(celda);
  return fila;
}

// Pide los inmuebles a la API y enseña los del propietario conectado
async function cargarMisInmueblesDeLaApi(cuerpoTabla, conFoto, cifra) {
  const usuario = usuarioConectado();
  if (usuario === null || usuario.id_rol !== 1) {
    return;
  }

  // Mientras llega la respuesta, aviso de "Cargando..."
  const columnas = conFoto ? 6 : 5;
  cuerpoTabla.innerHTML = '';
  cuerpoTabla.appendChild(crearFilaAviso('Cargando tus inmuebles...', columnas));
  if (cifra) {
    cifra.textContent = '–';
  }

  const respuesta = await pedirApi('/api/inmuebles');
  cuerpoTabla.innerHTML = '';

  if (respuesta.ok === false || Array.isArray(respuesta.datos) === false) {
    cuerpoTabla.appendChild(crearFilaAviso('No se han podido cargar tus inmuebles. Inténtalo de nuevo en un momento.', columnas));
    return;
  }

  // Solo los inmuebles de este propietario
  const mios = respuesta.datos.filter(function (inmueble) {
    return inmueble.id_propietario === usuario.id_usuario;
  });

  for (let i = 0; i < mios.length; i++) {
    cuerpoTabla.appendChild(crearFilaMiInmueble(mios[i], conFoto));
  }
  if (cifra) {
    cifra.textContent = mios.length;
    // La descripción de debajo, en singular o en plural
    const descripcion = cifra.parentElement.querySelector('.descripcion');
    if (mios.length === 1) {
      descripcion.textContent = 'inmueble publicado';
    } else {
      descripcion.textContent = 'inmuebles publicados';
    }
  }

  // Si no tiene ninguno, aviso
  if (mios.length === 0) {
    if (conFoto) {
      comprobarSiHayInmuebles();
    } else {
      cuerpoTabla.appendChild(crearFilaAviso('Todavía no has publicado ningún inmueble.', columnas));
    }
  }
}

// Solo se activa si la página actual es "Mis inmuebles"
if (misInmuebles) {
  comprobarSiHayInmuebles();
  cargarMisInmueblesDeLaApi(document.getElementById('cuerpo-tabla-inmuebles'), true, null);
}

// Solo se activa en el panel del propietario
const cuerpoInmueblesPanel = document.getElementById('cuerpo-inmuebles-panel');
if (cuerpoInmueblesPanel) {
  cargarMisInmueblesDeLaApi(cuerpoInmueblesPanel, false, document.getElementById('cifra-inmuebles'));
}


/* =====================================================================
   11. PAGOS (FILTRO POR ESTADO, DEL INQUILINO Y DEL PROPIETARIO)
   ===================================================================== */

// Las dos páginas de pagos usan los mismos ids
const botonFiltrarPagos = document.getElementById('boton-filtrar-pagos');

// Enseña solo las filas que tienen el estado elegido
function filtrarPagos() {
  const estadoElegido = document.getElementById('filtro-estado-pago').value;
  const filas = document.querySelectorAll('#cuerpo-tabla-pagos tr');

  let visibles = 0;

  for (let i = 0; i < filas.length; i++) {
    const estadoFila = filas[i].getAttribute('data-estado');

    if (estadoElegido === '' || estadoFila === estadoElegido) {
      filas[i].style.display = '';
      visibles++;
    } else {
      filas[i].style.display = 'none';
    }
  }

  // Texto "Mostrando X pagos"
  const textoResultados = document.getElementById('texto-resultados-pagos');
  if (visibles === 1) {
    textoResultados.textContent = 'Mostrando 1 pago';
  } else {
    textoResultados.textContent = 'Mostrando ' + visibles + ' pagos';
  }

  // Si no hay ninguna fila
  if (visibles === 0) {
    document.getElementById('seccion-tabla-pagos').style.display = 'none';
    document.getElementById('sin-pagos').style.display = 'block';
  } else {
    document.getElementById('seccion-tabla-pagos').style.display = 'block';
    document.getElementById('sin-pagos').style.display = 'none';
  }
}

// Vacía el filtro y vuelve a enseñar todos los pagos
function limpiarFiltroPagos() {
  document.getElementById('filtro-estado-pago').value = '';
  filtrarPagos();
}

// Solo se activa si la página actual es una de las de pagos
if (botonFiltrarPagos) {
  botonFiltrarPagos.addEventListener('click', filtrarPagos);
  document.getElementById('boton-limpiar-pagos').addEventListener('click', limpiarFiltroPagos);
}


/* =====================================================================
   12. INCIDENCIAS (LISTADO DEL INQUILINO Y DEL PROPIETARIO, Y FORMULARIO)
   ===================================================================== */

// --- Listado de incidencias ---

const cuerpoTablaIncidencias = document.getElementById('cuerpo-tabla-incidencias');

// Si la tabla no tiene ninguna fila
function comprobarSiHayIncidencias() {
  const filas = document.querySelectorAll('#cuerpo-tabla-incidencias tr');

  if (filas.length === 0) {
    document.getElementById('seccion-tabla-incidencias').style.display = 'none';
    document.getElementById('sin-incidencias').style.display = 'block';
  } else {
    document.getElementById('seccion-tabla-incidencias').style.display = '';
    document.getElementById('sin-incidencias').style.display = 'none';
  }
}

// --- Incidencias de la API ---
// GET /api/incidencias?usuario=:id devuelve las incidencias del usuario conectado

// Pide las incidencias del usuario conectado
async function pedirIncidenciasDeLaApi() {
  const usuario = usuarioConectado();
  if (usuario === null) {
    return null;
  }
  const respuesta = await pedirApi('/api/incidencias?usuario=' + usuario.id_usuario);
  if (respuesta.ok === false || Array.isArray(respuesta.datos) === false) {
    return null;
  }

  const incidencias = respuesta.datos;
  for (let i = 0; i < incidencias.length; i++) {
    await completarIncidencia(incidencias[i], usuario);
  }
  return incidencias;
}

// Lista de usuarios de la API (se pide una sola vez)
let usuariosDeLaApi = null;

// Busca el nombre completo de un usuario por su número
async function buscarNombreDeUsuario(idUsuario) {
  if (usuariosDeLaApi === null) {
    const respuesta = await pedirApi('/api/usuarios');
    if (respuesta.ok && Array.isArray(respuesta.datos)) {
      usuariosDeLaApi = respuesta.datos;
    } else {
      usuariosDeLaApi = [];
    }
  }
  for (let i = 0; i < usuariosDeLaApi.length; i++) {
    if (usuariosDeLaApi[i].id_usuario === idUsuario) {
      return nombreCompleto(usuariosDeLaApi[i].nombre, usuariosDeLaApi[i].apellidos);
    }
  }
  return '';
}

// Añade a la incidencia los campos que usa la web: inmueble, inquilino y propietario
async function completarIncidencia(incidencia, usuario) {
  if (!incidencia.inmueble) {
    incidencia.inmueble = incidencia.inmueble_titulo;
  }
  if (!incidencia.inquilino) {
    incidencia.inquilino = nombreCompleto(incidencia.inquilino_nombre, incidencia.inquilino_apellidos);
  }
  if (!incidencia.propietario) {
    if (incidencia.id_propietario === usuario.id_usuario) {
      // El propietario es el usuario conectado
      incidencia.propietario = nombreCompleto(usuario.nombre, usuario.apellidos);
    } else {
      // Si no, se busca en la lista de usuarios
      incidencia.propietario = await buscarNombreDeUsuario(incidencia.id_propietario);
    }
  }
}

// Crea una celda con una insignia con su color
function crearCeldaInsignia(texto) {
  const celda = document.createElement('td');
  const insignia = document.createElement('span');
  insignia.className = clasesDeInsignia(texto);
  insignia.textContent = texto;
  celda.appendChild(insignia);
  return celda;
}

// Crea la fila de una incidencia
function crearFilaIncidencia(incidencia, esPropietario) {
  const fila = document.createElement('tr');
  fila.appendChild(crearCelda(incidencia.titulo));

  if (esPropietario) {
    fila.appendChild(crearCelda(incidencia.inmueble));
    fila.appendChild(crearCelda(incidencia.inquilino));
  } else {
    fila.appendChild(crearCelda(incidencia.categoria));
  }

  fila.appendChild(crearCeldaInsignia(incidencia.prioridad));
  fila.appendChild(crearCeldaInsignia(incidencia.estado));
  fila.appendChild(crearCelda(fechaDeLaApi(incidencia.fecha_creacion)));

  const celdaAcciones = document.createElement('td');
  if (esPropietario) {
    const detalle = 'detalle-incidencia-propietario.html?id=' + incidencia.id_incidencia;
    celdaAcciones.appendChild(crearEnlace('Ver', detalle));
    celdaAcciones.appendChild(crearEnlace('Actualizar', detalle + '#actualizar-estado'));
  } else {
    celdaAcciones.appendChild(crearEnlace('Ver', 'detalle-incidencia-inquilino.html?id=' + incidencia.id_incidencia));
  }
  fila.appendChild(celdaAcciones);

  return fila;
}

// Escribe una cifra del resumen y la frase de debajo
function escribirCifraIncidencias(idCifra, numero, textoNinguna, textoUna, textoVarias) {
  const cifra = document.getElementById(idCifra);
  cifra.textContent = numero;
  const descripcion = cifra.parentElement.querySelector('.descripcion');
  if (numero === 0) {
    descripcion.textContent = textoNinguna;
  } else if (numero === 1) {
    descripcion.textContent = textoUna;
  } else {
    descripcion.textContent = textoVarias;
  }
}

// Rellena la tabla y las cifras del resumen con las incidencias de la API
async function cargarIncidenciasDeLaApi() {
  const incidencias = await pedirIncidenciasDeLaApi();
  if (incidencias === null) {
    return;
  }

  const esPropietario = usuarioConectado().id_rol === 1;

  // Se cambian las filas de prueba por las de la API
  cuerpoTablaIncidencias.innerHTML = '';
  let abiertas = 0;
  let enCurso = 0;
  let resueltas = 0;
  for (let i = 0; i < incidencias.length; i++) {
    cuerpoTablaIncidencias.appendChild(crearFilaIncidencia(incidencias[i], esPropietario));
    if (incidencias[i].estado === 'Abierta') {
      abiertas++;
    } else if (incidencias[i].estado === 'En curso') {
      enCurso++;
    } else if (incidencias[i].estado === 'Resuelta') {
      resueltas++;
    }
  }

  escribirCifraIncidencias('cifra-abiertas', abiertas, 'ninguna sin resolver', 'incidencia sin resolver', 'incidencias sin resolver');
  escribirCifraIncidencias('cifra-en-curso', enCurso, 'ninguna se está resolviendo', 'se está resolviendo', 'se están resolviendo');
  escribirCifraIncidencias('cifra-resueltas', resueltas, 'todavía ninguna', 'incidencia resuelta', 'incidencias resueltas');
  let textoTotal = 'desde el inicio del contrato';
  if (esPropietario) {
    textoTotal = 'en todos mis inmuebles';
  }
  escribirCifraIncidencias('cifra-total', incidencias.length, 'todavía ninguna', textoTotal, textoTotal);

  // Si no hay ninguna, se enseña el mensaje
  comprobarSiHayIncidencias();
}

// Solo en los listados de incidencias
if (cuerpoTablaIncidencias) {
  comprobarSiHayIncidencias();
  cargarIncidenciasDeLaApi();
}

// --- Formulario de nueva incidencia ---

const formularioIncidencia = document.getElementById('formulario-incidencia');

// Cuando la persona escribe o elige algo en un campo
function quitarErrorAlEscribirEnIncidencia(evento) {
  quitarError(evento.target.id);
}

// Cuando se elige una prioridad, se quita su error
function quitarErrorDeLaPrioridad() {
  document.getElementById('error-prioridad').textContent = '';
}

// Se ejecuta al pulsar el botón "Enviar incidencia"
function validarIncidencia(evento) {
  evento.preventDefault();

  // Campos del formulario
  const titulo = document.getElementById('titulo-incidencia');
  const categoria = document.getElementById('categoria-incidencia');
  const opcionesPrioridad = document.getElementsByName('prioridad');
  const descripcion = document.getElementById('descripcion-incidencia');
  const foto = document.getElementById('foto-incidencia');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioIncidencia);

  // --- Título (mínimo 5 caracteres) ---
  if (titulo.value.trim() === '') {
    mostrarError('titulo-incidencia', 'error-titulo-incidencia', 'El título es obligatorio.');
    if (primerError === null) {
      primerError = titulo;
    }
  } else if (titulo.value.trim().length < 5) {
    mostrarError('titulo-incidencia', 'error-titulo-incidencia', 'El título debe tener al menos 5 caracteres.');
    if (primerError === null) {
      primerError = titulo;
    }
  }

  // --- Categoría (hay que elegir una) ---
  if (categoria.value === '') {
    mostrarError('categoria-incidencia', 'error-categoria-incidencia', 'Selecciona una categoría.');
    if (primerError === null) {
      primerError = categoria;
    }
  }

  // --- Prioridad (hay que elegir una de las tres opciones) ---
  let hayPrioridadElegida = false;
  for (let i = 0; i < opcionesPrioridad.length; i++) {
    if (opcionesPrioridad[i].checked) {
      hayPrioridadElegida = true;
    }
  }

  if (hayPrioridadElegida === false) {
    document.getElementById('error-prioridad').textContent = 'Selecciona una prioridad.';
    if (primerError === null) {
      primerError = opcionesPrioridad[0];
    }
  }

  // --- Descripción (mínimo 20 caracteres) ---
  if (descripcion.value.trim() === '') {
    mostrarError('descripcion-incidencia', 'error-descripcion-incidencia', 'La descripción es obligatoria.');
    if (primerError === null) {
      primerError = descripcion;
    }
  } else if (descripcion.value.trim().length < 20) {
    mostrarError('descripcion-incidencia', 'error-descripcion-incidencia', 'La descripción debe tener al menos 20 caracteres.');
    if (primerError === null) {
      primerError = descripcion;
    }
  }

  // --- Foto (opcional) ---
  if (foto.files.length > 0 && foto.files[0].type.indexOf('image/') !== 0) {
    mostrarError('foto-incidencia', 'error-foto-incidencia', 'El archivo tiene que ser una imagen.');
    if (primerError === null) {
      primerError = foto;
    }
  }

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien, se envía a la API
  enviarIncidenciaALaApi();
}

// Envía la incidencia a la API
async function enviarIncidenciaALaApi() {
  const boton = document.getElementById('boton-incidencia');
  const usuario = usuarioConectado();

  // Sin sesión o si la ruta todavía no existe
  function enviarSinApi() {
    alert('Incidencia enviada correctamente. (Pendiente de conexión con la API)');
    formularioIncidencia.reset();
  }

  if (usuario === null) {
    enviarSinApi();
    return;
  }
  if (usuario.id_rol !== 2) {
    mostrarMensajeFormulario('mensaje-incidencia', 'Solo los inquilinos pueden abrir incidencias.', 'error');
    return;
  }

  // La categoría y la prioridad se envían con su texto
  const categoria = document.getElementById('categoria-incidencia');
  const prioridad = document.querySelector('input[name="prioridad"]:checked');
  const textoPrioridad = prioridad.value.charAt(0).toUpperCase() + prioridad.value.substring(1);

  const datos = {
    id_inquilino: usuario.id_usuario,
    titulo: document.getElementById('titulo-incidencia').value.trim(),
    categoria: categoria.options[categoria.selectedIndex].text,
    prioridad: textoPrioridad,
    descripcion: document.getElementById('descripcion-incidencia').value.trim()
  };

  ponerBotonEsperando(boton, 'Enviando...');
  ocultarMensajeFormulario('mensaje-incidencia');

  const respuesta = await enviarApi('/api/incidencias', datos);

  if (respuesta.ok) {
    mostrarMensajeFormulario('mensaje-incidencia', 'Incidencia enviada. El propietario ya puede verla.', 'info');
    formularioIncidencia.reset();
    setTimeout(function () {
      window.location.href = 'incidencias-inquilino.html';
    }, 1500);
    return;
  }

  devolverBoton(boton);
  if (rutaSinHacer(respuesta)) {
    enviarSinApi();
  } else if (respuesta.estado === 0) {
    mostrarMensajeFormulario('mensaje-incidencia', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en un momento.', 'error');
  } else {
    // Por ejemplo, si el inquilino no tiene contrato, el backend lo explica en su mensaje
    mostrarMensajeFormulario('mensaje-incidencia', mensajeDeLaApi(respuesta, 'No se ha podido enviar la incidencia. Inténtalo de nuevo.'), 'error');
  }
}

// Solo en nueva incidencia
if (formularioIncidencia) {
  const idsDeLosCamposIncidencia = ['titulo-incidencia', 'categoria-incidencia', 'descripcion-incidencia', 'foto-incidencia'];
  for (let i = 0; i < idsDeLosCamposIncidencia.length; i++) {
    const campo = document.getElementById(idsDeLosCamposIncidencia[i]);
    campo.addEventListener('input', quitarErrorAlEscribirEnIncidencia);
    campo.addEventListener('change', quitarErrorAlEscribirEnIncidencia);
  }

  const opcionesPrioridadDelFormulario = document.getElementsByName('prioridad');
  for (let i = 0; i < opcionesPrioridadDelFormulario.length; i++) {
    opcionesPrioridadDelFormulario[i].addEventListener('change', quitarErrorDeLaPrioridad);
  }

  formularioIncidencia.addEventListener('submit', validarIncidencia);
}


/* =====================================================================
   13. MENSAJES (ENVIAR UN MENSAJE Y ELEGIR LA CONVERSACIÓN)
   ===================================================================== */

const formularioMensaje = document.getElementById('formulario-mensaje');

// Cuando la persona escribe, se quita el error
function quitarErrorAlEscribirMensaje(evento) {
  quitarError(evento.target.id);
}

// Devuelve un número con dos cifras
function conDosCifras(numero) {
  if (numero < 10) {
    return '0' + numero;
  }
  return '' + numero;
}

// Devuelve la zona de mensajes que se está viendo
function buscarZonaDeMensajes() {
  const zonas = document.querySelectorAll('.chat-mensajes');

  for (let i = 0; i < zonas.length; i++) {
    if (zonas[i].style.display !== 'none') {
      return zonas[i];
    }
  }
}

// Se ejecuta al pulsar el botón "Enviar mensaje"
function enviarMensaje(evento) {
  evento.preventDefault();

  const texto = document.getElementById('texto-mensaje');
  const zonaMensajes = buscarZonaDeMensajes();

  limpiarErrores(formularioMensaje);

  // El mensaje no puede estar vacío
  if (texto.value.trim() === '') {
    mostrarError('texto-mensaje', 'error-texto-mensaje', 'Escribe un mensaje antes de enviar.');
    texto.focus();
    return;
  }

  // Se crea la burbuja nueva
  const burbuja = document.createElement('div');
  burbuja.className = 'burbuja burbuja-enviada';

  const parrafo = document.createElement('p');
  parrafo.textContent = texto.value.trim();

  const ahora = new Date();
  const hora = document.createElement('span');
  hora.className = 'fecha-mensaje';
  hora.textContent = 'Hoy, ' + conDosCifras(ahora.getHours()) + ':' + conDosCifras(ahora.getMinutes());

  burbuja.appendChild(parrafo);
  burbuja.appendChild(hora);
  zonaMensajes.appendChild(burbuja);

  // Se baja hasta el último mensaje y se vacía el campo
  zonaMensajes.scrollTop = zonaMensajes.scrollHeight;
  formularioMensaje.reset();
  texto.focus();
}

// Se ejecuta al pulsar uno de los botones de inquilino
function cambiarConversacion(evento) {
  const botonElegido = evento.currentTarget;
  const conversacionElegida = botonElegido.getAttribute('data-conversacion');

  // Muestra la conversación elegida
  const zonas = document.querySelectorAll('.chat-mensajes');
  for (let i = 0; i < zonas.length; i++) {
    if (zonas[i].getAttribute('data-conversacion') === conversacionElegida) {
      zonas[i].style.display = 'flex';
    } else {
      zonas[i].style.display = 'none';
    }
  }

  // Solo el botón elegido queda marcado
  const botones = document.querySelectorAll('.pestana');
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.remove('activa');
  }
  botonElegido.classList.add('activa');

  // Se cambian el nombre y el detalle de la cabecera
  document.getElementById('chat-nombre').textContent = botonElegido.getAttribute('data-nombre');
  document.getElementById('chat-detalle').textContent = botonElegido.getAttribute('data-detalle');

  // Se quita el error y se baja hasta el último mensaje
  limpiarErrores(formularioMensaje);
  const zonaElegida = buscarZonaDeMensajes();
  zonaElegida.scrollTop = zonaElegida.scrollHeight;
}

// Solo en mensajes
if (formularioMensaje) {
  document.getElementById('texto-mensaje').addEventListener('input', quitarErrorAlEscribirMensaje);
  formularioMensaje.addEventListener('submit', enviarMensaje);

  // Botones para elegir la conversación
  const botonesDeConversacion = document.querySelectorAll('.pestana');
  for (let i = 0; i < botonesDeConversacion.length; i++) {
    botonesDeConversacion[i].addEventListener('click', cambiarConversacion);
  }
}


/* =====================================================================
   14. DETALLE DE INCIDENCIA (DEL INQUILINO Y DEL PROPIETARIO, Y CAMBIAR EL ESTADO)
   ===================================================================== */

// Las dos páginas de detalle usan los mismos ids
const detalleIncidencia = document.getElementById('detalle-incidencia');

// Lista de incidencias
const listaIncidencias = [
  {
    id: 1,
    referencia: 'INC-001',
    titulo: 'Goteo leve en grifo de cocina',
    inmueble: 'Apartamento céntrico junto a Ruzafa, Valencia',
    inquilino: 'Lucía Fernández Gómez',
    propietario: 'Carlos Mendoza Ruiz',
    categoria: 'Fontanería',
    prioridad: 'Media',
    estado: 'Abierta',
    fecha: '10/11/2026',
    descripcion: 'El grifo del fregadero gotea ligeramente al cerrar del todo.',
    seguimiento: [
      { autor: 'Lucía Fernández Gómez', fecha: '10/11/2026', texto: 'Se detecta un goteo continuo al cerrar el monomando de la cocina.' }
    ]
  }
];

// Busca una incidencia por su número
function buscarIncidencia(id) {
  for (let i = 0; i < listaIncidencias.length; i++) {
    if (listaIncidencias[i].id === id) {
      return listaIncidencias[i];
    }
  }
  return null;
}

// Devuelve las clases de una insignia según su texto
function clasesDeInsignia(texto) {
  if (texto === 'Alta' || texto === 'Rechazada') {
    return 'insignia insignia-alta';
  }
  if (texto === 'Resuelta' || texto === 'Activo' || texto === 'Aceptada' || texto === 'Pagado') {
    return 'insignia insignia-ok';
  }
  return 'insignia insignia-contorno';
}

// Añade una entrada al final de la lista de seguimiento
function anadirSeguimiento(entrada) {
  const elemento = document.createElement('li');
  elemento.className = 'mensaje';

  const cabecera = document.createElement('div');
  cabecera.className = 'mensaje-cabecera';

  const autor = document.createElement('strong');
  autor.textContent = entrada.autor;

  const fecha = document.createElement('span');
  fecha.className = 'fecha-mensaje';
  fecha.textContent = entrada.fecha;

  const texto = document.createElement('p');
  texto.textContent = entrada.texto;

  cabecera.appendChild(autor);
  cabecera.appendChild(fecha);
  elemento.appendChild(cabecera);
  elemento.appendChild(texto);
  document.getElementById('incidencia-seguimiento').appendChild(elemento);
}

// Incidencia que se está viendo
let incidenciaActual = null;

// Convierte una incidencia de la API al formato de la lista de prueba
function incidenciaDeLaApi(dato) {
  let seguimiento = dato.seguimiento;
  if (Array.isArray(seguimiento) === false || seguimiento.length === 0) {
    seguimiento = [{ autor: dato.inquilino, fecha: fechaDeLaApi(dato.fecha_creacion), texto: 'Ha abierto la incidencia.' }];
  }
  return {
    id: dato.id_incidencia,
    referencia: dato.referencia,
    titulo: dato.titulo,
    inmueble: dato.inmueble,
    inquilino: dato.inquilino,
    propietario: dato.propietario,
    categoria: dato.categoria,
    prioridad: dato.prioridad,
    estado: dato.estado,
    fecha: fechaDeLaApi(dato.fecha_creacion),
    descripcion: dato.descripcion,
    seguimiento: seguimiento,
    deLaApi: true
  };
}

// Rellena el detalle de la incidencia
async function mostrarIncidencia() {
  const parametros = new URLSearchParams(window.location.search);
  const id = parseInt(parametros.get('id'));

  const incidencias = await pedirIncidenciasDeLaApi();
  if (incidencias === null) {
    incidenciaActual = buscarIncidencia(id);
  } else {
    incidenciaActual = null;
    for (let i = 0; i < incidencias.length; i++) {
      if (incidencias[i].id_incidencia === id) {
        incidenciaActual = incidenciaDeLaApi(incidencias[i]);
      }
    }
  }

  // Si no existe: se esconde el contenido y se enseña el mensaje
  if (incidenciaActual === null) {
    document.getElementById('detalle-contenido').style.display = 'none';
    document.getElementById('detalle-no-encontrado').style.display = 'block';
    return;
  }

  // Título de la pestaña del navegador
  document.title = 'AlquiTech – ' + incidenciaActual.titulo;

  // Título y datos
  document.getElementById('incidencia-titulo').textContent = incidenciaActual.titulo;
  document.getElementById('incidencia-referencia').textContent = incidenciaActual.referencia;
  document.getElementById('incidencia-fecha').textContent = incidenciaActual.fecha;
  document.getElementById('incidencia-inmueble').textContent = incidenciaActual.inmueble;
  document.getElementById('incidencia-categoria').textContent = incidenciaActual.categoria;
  document.getElementById('incidencia-inquilino').textContent = incidenciaActual.inquilino;
  document.getElementById('incidencia-propietario').textContent = incidenciaActual.propietario;
  document.getElementById('incidencia-descripcion').textContent = incidenciaActual.descripcion;

  // Prioridad y estado: el texto y el color de la insignia
  const prioridad = document.getElementById('incidencia-prioridad');
  prioridad.textContent = incidenciaActual.prioridad;
  prioridad.className = clasesDeInsignia(incidenciaActual.prioridad);

  const estado = document.getElementById('incidencia-estado');
  estado.textContent = incidenciaActual.estado;
  estado.className = clasesDeInsignia(incidenciaActual.estado);

  // Lista de seguimiento: se añade una entrada por cada paso
  for (let i = 0; i < incidenciaActual.seguimiento.length; i++) {
    anadirSeguimiento(incidenciaActual.seguimiento[i]);
  }
}

// Solo en el detalle de incidencia
if (detalleIncidencia) {
  mostrarIncidencia();
}

// --- Cambiar el estado (propietario) ---

const formularioEstado = document.getElementById('formulario-estado');

// Cuando se elige un estado, se quita el error
function quitarErrorAlElegirEstado(evento) {
  quitarError(evento.target.id);
}

// Devuelve la fecha de hoy con el formato 31/10/2026
function fechaDeHoy() {
  const hoy = new Date();
  return conDosCifras(hoy.getDate()) + '/' + conDosCifras(hoy.getMonth() + 1) + '/' + hoy.getFullYear();
}

// Se ejecuta al pulsar el botón "Guardar estado"
async function cambiarEstado(evento) {
  evento.preventDefault();

  // Mientras se carga la incidencia todavía no se puede cambiar
  if (incidenciaActual === null) {
    return;
  }

  const nuevoEstado = document.getElementById('nuevo-estado');
  const comentario = document.getElementById('comentario-estado');

  limpiarErrores(formularioEstado);
  ocultarMensajeFormulario('mensaje-estado');

  // Hay que elegir un estado
  if (nuevoEstado.value === '') {
    mostrarError('nuevo-estado', 'error-nuevo-estado', 'Selecciona el nuevo estado.');
    nuevoEstado.focus();
    return;
  }

  // Tiene que ser distinto del que ya tiene
  if (nuevoEstado.value === incidenciaActual.estado) {
    mostrarError('nuevo-estado', 'error-nuevo-estado', 'La incidencia ya está en ese estado.');
    nuevoEstado.focus();
    return;
  }

  // Si viene de la API, primero se guarda allí
  if (incidenciaActual.deLaApi) {
    const boton = document.getElementById('boton-estado');
    ponerBotonEsperando(boton, 'Guardando...');

    const respuesta = await cambiarApi('/api/incidencias/' + incidenciaActual.id, {
      estado: nuevoEstado.value,
      comentario: comentario.value.trim(),
      autor: incidenciaActual.propietario
    });

    devolverBoton(boton);

    // Si falla, se avisa y no se cambia nada
    if (respuesta.ok === false && rutaSinHacer(respuesta) === false) {
      if (respuesta.estado === 0) {
        mostrarMensajeFormulario('mensaje-estado', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en un momento.', 'error');
      } else {
        mostrarMensajeFormulario('mensaje-estado', mensajeDeLaApi(respuesta, 'No se ha podido guardar el estado. Inténtalo de nuevo.'), 'error');
      }
      return;
    }
  }

  // Se cambia el estado y la insignia de los datos
  incidenciaActual.estado = nuevoEstado.value;

  const estado = document.getElementById('incidencia-estado');
  estado.textContent = incidenciaActual.estado;
  estado.className = clasesDeInsignia(incidenciaActual.estado);

  // Se añade el cambio al seguimiento
  let texto = 'Ha cambiado el estado a "' + incidenciaActual.estado + '".';
  if (comentario.value.trim() !== '') {
    texto = texto + ' ' + comentario.value.trim();
  }

  anadirSeguimiento({ autor: incidenciaActual.propietario, fecha: fechaDeHoy(), texto: texto });

  formularioEstado.reset();
}

// Solo en el detalle del propietario (formulario de estado)
if (formularioEstado) {
  document.getElementById('nuevo-estado').addEventListener('change', quitarErrorAlElegirEstado);
  formularioEstado.addEventListener('submit', cambiarEstado);
}


/* =====================================================================
   15. DETALLE DE CONTRATO (DEL PROPIETARIO)
   ===================================================================== */

const detalleContrato = document.getElementById('detalle-contrato');

// Lista de contratos
const listaContratos = [
  {
    id: 1,
    idInmueble: 3,
    inmueble: 'Apartamento céntrico junto a Ruzafa',
    ciudad: 'Valencia',
    inquilino: 'Lucía Fernández Gómez',
    emailInquilino: 'inquilino@alquitech.es',
    telefonoInquilino: '+34 698 765 432',
    estado: 'Activo',
    inicio: '01/11/2026',
    fin: '31/10/2027',
    duracion: 12,
    cuota: '980',
    fianza: '980',
    documentos: [
      { nombre: 'Contrato de alquiler firmado', fecha: '01/11/2026' }
    ]
  }
];

// Busca un contrato por su número
function buscarContrato(id) {
  for (let i = 0; i < listaContratos.length; i++) {
    if (listaContratos[i].id === id) {
      return listaContratos[i];
    }
  }
  return null;
}

// Rellena el detalle del contrato
function mostrarContrato() {
  const parametros = new URLSearchParams(window.location.search);
  const id = parseInt(parametros.get('id'));
  const contrato = buscarContrato(id);

  // Si no existe: se esconde el contenido y se enseña el mensaje
  if (contrato === null) {
    document.getElementById('detalle-contenido').style.display = 'none';
    document.getElementById('detalle-no-encontrado').style.display = 'block';
    return;
  }

  // Título de la pestaña del navegador y de la página
  document.title = 'AlquiTech – Contrato de ' + contrato.inquilino;
  document.getElementById('contrato-titulo').textContent = 'Contrato: ' + contrato.inmueble;

  // Tarjetas de resumen
  document.getElementById('resumen-estado').textContent = contrato.estado;
  document.getElementById('resumen-fin').textContent = 'hasta ' + contrato.fin;
  document.getElementById('resumen-cuota').textContent = contrato.cuota + ' €';
  document.getElementById('resumen-fianza').textContent = contrato.fianza + ' €';
  document.getElementById('resumen-duracion').textContent = contrato.duracion;

  // Datos del contrato y enlace al inmueble
  document.getElementById('contrato-ver-inmueble').href = 'detalle-inmueble.html?id=' + contrato.idInmueble;
  document.getElementById('contrato-inmueble').textContent = contrato.inmueble;
  document.getElementById('contrato-ciudad').textContent = contrato.ciudad;
  document.getElementById('contrato-inquilino').textContent = contrato.inquilino;
  document.getElementById('contrato-inicio').textContent = contrato.inicio;
  document.getElementById('contrato-fin').textContent = contrato.fin;
  document.getElementById('contrato-cuota').textContent = contrato.cuota + ' €';
  document.getElementById('contrato-fianza').textContent = contrato.fianza + ' €';
  document.getElementById('contrato-email').textContent = contrato.emailInquilino;
  document.getElementById('contrato-telefono').textContent = contrato.telefonoInquilino;

  const estado = document.getElementById('contrato-estado');
  estado.textContent = contrato.estado;
  estado.className = clasesDeInsignia(contrato.estado);

  // Condiciones que dependen del contrato
  document.getElementById('condicion-duracion').textContent = contrato.duracion + ' meses, desde el ' + contrato.inicio + ' hasta el ' + contrato.fin + '.';
  document.getElementById('condicion-pago').textContent = contrato.cuota + ' € al mes, que se pagan antes del día 1 de cada mes.';

  // Tabla de documentos: se crea una fila por cada documento
  const cuerpoTabla = document.getElementById('cuerpo-tabla-documentos');
  for (let i = 0; i < contrato.documentos.length; i++) {
    const fila = document.createElement('tr');

    const celdaNombre = document.createElement('td');
    celdaNombre.textContent = contrato.documentos[i].nombre;

    const celdaFecha = document.createElement('td');
    celdaFecha.textContent = contrato.documentos[i].fecha;

    // Pendiente: las descargas vendrán del backend
    const celdaAcciones = document.createElement('td');
    const enlace = document.createElement('a');
    enlace.href = '#';
    enlace.textContent = 'Descargar';
    celdaAcciones.appendChild(enlace);

    fila.appendChild(celdaNombre);
    fila.appendChild(celdaFecha);
    fila.appendChild(celdaAcciones);
    cuerpoTabla.appendChild(fila);
  }
}

// Solo se activa si la página actual es el detalle de contrato
if (detalleContrato) {
  mostrarContrato();
}


/* =====================================================================
   16. EDITAR INMUEBLE
   ===================================================================== */

// Mismos campos que "Publicar inmueble"
const formularioEditar = document.getElementById('formulario-editar');

// Número del inmueble que se está editando
let idInmuebleEditar = 0;

// Rellena el formulario con los datos del inmueble
async function rellenarFormularioEditar() {
  const parametros = new URLSearchParams(window.location.search);
  const id = parseInt(parametros.get('id'));
  idInmuebleEditar = id;
  const inmueble = await buscarInmuebleCompleto(id);

  // Si no existe, aviso
  if (inmueble === null) {
    document.getElementById('editar-contenido').style.display = 'none';
    document.getElementById('editar-no-encontrado').style.display = 'block';
    return;
  }

  // Título de la pestaña del navegador
  document.title = 'AlquiTech – Editar ' + inmueble.titulo;

  // Campos de texto
  document.getElementById('titulo').value = inmueble.titulo;
  document.getElementById('ciudad').value = inmueble.ciudad.toLowerCase();
  document.getElementById('direccion').value = inmueble.direccion;
  document.getElementById('descripcion').value = inmueble.descripcion;

  // El precio y la fianza están guardados con punto de miles
  document.getElementById('precio').value = inmueble.precio.split('.').join('');
  document.getElementById('fianza').value = inmueble.fianza.split('.').join('');

  document.getElementById('habitaciones').value = inmueble.habitaciones;
  document.getElementById('banos').value = inmueble.banos;
  document.getElementById('superficie').value = inmueble.superficie;

  // Marca sus características
  const casillas = document.getElementsByName('caracteristicas');
  for (let i = 0; i < casillas.length; i++) {
    if (inmueble.casillas.indexOf(casillas[i].value) !== -1) {
      casillas[i].checked = true;
    }
  }

  // Foto actual
  document.getElementById('foto-actual').src = inmueble.imagen;
  document.getElementById('foto-actual').alt = inmueble.textoImagen;
}

// Se ejecuta al pulsar el botón "Guardar cambios"
function validarEditar(evento) {
  evento.preventDefault();

  // Al editar, la foto no es obligatoria
  const primerError = comprobarDatosInmueble(formularioEditar, false);

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien, se guardan los cambios en la API
  guardarInmuebleEnLaApi();
}

// Envía los cambios del inmueble a la API
async function guardarInmuebleEnLaApi() {
  const boton = document.getElementById('boton-editar');
  const usuario = usuarioConectado();

  // Sin sesión iniciada o si la ruta todavía no existe en el backend
  function guardarSinApi() {
    alert('Cambios guardados correctamente. (Pendiente de conexión con la API)');
    window.location.href = 'mis-inmuebles.html';
  }

  if (usuario === null) {
    guardarSinApi();
    return;
  }

  // Mismos datos que al publicar
  const ciudad = document.getElementById('ciudad');
  const datos = {
    titulo: document.getElementById('titulo').value.trim(),
    ciudad: ciudad.options[ciudad.selectedIndex].text,
    direccion: document.getElementById('direccion').value.trim(),
    precio: Number(document.getElementById('precio').value.trim()),
    fianza: Number(document.getElementById('fianza').value.trim()),
    habitaciones: Number(document.getElementById('habitaciones').value.trim()),
    banos: Number(document.getElementById('banos').value.trim()),
    superficie: Number(document.getElementById('superficie').value.trim()),
    descripcion: document.getElementById('descripcion').value.trim()
  };

  ponerBotonEsperando(boton, 'Guardando...');
  ocultarMensajeFormulario('mensaje-editar');

  const respuesta = await cambiarApi('/api/inmuebles/' + idInmuebleEditar, datos);

  if (respuesta.ok) {
    mostrarMensajeFormulario('mensaje-editar', 'Cambios guardados.', 'info');
    setTimeout(function () {
      window.location.href = 'mis-inmuebles.html';
    }, 1500);
    return;
  }

  devolverBoton(boton);
  if (rutaSinHacer(respuesta)) {
    guardarSinApi();
  } else if (respuesta.estado === 0) {
    mostrarMensajeFormulario('mensaje-editar', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en un momento.', 'error');
  } else {
    mostrarMensajeFormulario('mensaje-editar', mensajeDeLaApi(respuesta, 'No se han podido guardar los cambios. Revisa los datos e inténtalo de nuevo.'), 'error');
  }
}

// Solo en editar inmueble
if (formularioEditar) {
  rellenarFormularioEditar();

  const idsDeLosCamposEditar = ['titulo', 'ciudad', 'direccion', 'precio', 'fianza', 'habitaciones', 'banos', 'superficie', 'descripcion', 'foto'];
  for (let i = 0; i < idsDeLosCamposEditar.length; i++) {
    const campo = document.getElementById(idsDeLosCamposEditar[i]);
    campo.addEventListener('input', quitarErrorAlEscribirEnPublicar);
    campo.addEventListener('change', quitarErrorAlEscribirEnPublicar);
  }

  formularioEditar.addEventListener('submit', validarEditar);
}


/* =====================================================================
   17. FORMULARIO DE CONTACTO
   ===================================================================== */

const formularioContacto = document.getElementById('formulario-contacto');

// Cuando la persona escribe o elige algo en un campo
function quitarErrorAlEscribirEnContacto(evento) {
  quitarError(evento.target.id);
}

// Cuando se marca la casilla de la privacidad
function quitarErrorDeLaPrivacidad() {
  document.getElementById('error-acepto-privacidad').textContent = '';
}

// Se ejecuta al pulsar el botón "Enviar mensaje"
function validarContacto(evento) {
  evento.preventDefault();

  // Campos del formulario
  const nombre = document.getElementById('nombre-contacto');
  const email = document.getElementById('email-contacto');
  const asunto = document.getElementById('asunto-contacto');
  const mensaje = document.getElementById('mensaje-contacto');
  const privacidad = document.getElementById('acepto-privacidad');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioContacto);

  // --- Nombre ---
  if (nombre.value.trim() === '') {
    mostrarError('nombre-contacto', 'error-nombre-contacto', 'El nombre es obligatorio.');
    if (primerError === null) {
      primerError = nombre;
    }
  } else if (esNombreValido(nombre.value.trim()) === false) {
    mostrarError('nombre-contacto', 'error-nombre-contacto', 'Introduce un nombre válido (mínimo 2 letras).');
    if (primerError === null) {
      primerError = nombre;
    }
  }

  // --- Correo electrónico ---
  if (email.value.trim() === '') {
    mostrarError('email-contacto', 'error-email-contacto', 'El correo electrónico es obligatorio.');
    if (primerError === null) {
      primerError = email;
    }
  } else if (esEmailValido(email.value.trim()) === false) {
    mostrarError('email-contacto', 'error-email-contacto', 'Introduce un correo válido, por ejemplo correo@ejemplo.com.');
    if (primerError === null) {
      primerError = email;
    }
  }

  // --- Asunto (hay que elegir uno) ---
  if (asunto.value === '') {
    mostrarError('asunto-contacto', 'error-asunto-contacto', 'Selecciona un asunto.');
    if (primerError === null) {
      primerError = asunto;
    }
  }

  // --- Mensaje (mínimo 20 caracteres) ---
  if (mensaje.value.trim() === '') {
    mostrarError('mensaje-contacto', 'error-mensaje-contacto', 'El mensaje es obligatorio.');
    if (primerError === null) {
      primerError = mensaje;
    }
  } else if (mensaje.value.trim().length < 20) {
    mostrarError('mensaje-contacto', 'error-mensaje-contacto', 'El mensaje debe tener al menos 20 caracteres.');
    if (primerError === null) {
      primerError = mensaje;
    }
  }

  // --- Privacidad (hay que aceptarla para poder enviar) ---
  if (privacidad.checked === false) {
    document.getElementById('error-acepto-privacidad').textContent = 'Debes aceptar la política de privacidad.';
    if (primerError === null) {
      primerError = privacidad;
    }
  }

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien
  alert('Mensaje enviado correctamente. Te responderemos lo antes posible. (Pendiente de conexión con la API)');
  formularioContacto.reset();
}

// Solo en contacto
if (formularioContacto) {
  const idsDeLosCamposContacto = ['nombre-contacto', 'email-contacto', 'asunto-contacto', 'mensaje-contacto'];
  for (let i = 0; i < idsDeLosCamposContacto.length; i++) {
    const campo = document.getElementById(idsDeLosCamposContacto[i]);
    campo.addEventListener('input', quitarErrorAlEscribirEnContacto);
    campo.addEventListener('change', quitarErrorAlEscribirEnContacto);
  }

  document.getElementById('acepto-privacidad').addEventListener('change', quitarErrorDeLaPrivacidad);

  formularioContacto.addEventListener('submit', validarContacto);
}


/* =====================================================================
   18. ¿CÓMO FUNCIONA? (ELEGIR EL PERFIL Y CERRAR LAS PREGUNTAS)
   ===================================================================== */

const comoFunciona = document.getElementById('como-funciona');

// Se ejecuta al pulsar "Soy propietario" o "Soy inquilino"
function cambiarPerfil(evento) {
  const botonElegido = evento.currentTarget;
  const rolElegido = botonElegido.getAttribute('data-rol');

  // Muestra los pasos del perfil elegido
  const listas = document.querySelectorAll('.lista-pasos');
  for (let i = 0; i < listas.length; i++) {
    if (listas[i].getAttribute('data-rol') === rolElegido) {
      listas[i].style.display = 'block';
    } else {
      listas[i].style.display = 'none';
    }
  }

  // Solo el botón elegido queda marcado
  const botones = document.querySelectorAll('.selector-rol .pestana');
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.remove('activa');
  }
  botonElegido.classList.add('activa');
}

// Se ejecuta con cualquier clic en la página
function cerrarPreguntasAlClicarFuera(evento) {
  const preguntas = document.querySelectorAll('.pregunta');

  for (let i = 0; i < preguntas.length; i++) {
    // ¿Se ha pulsado dentro de la pregunta?
    if (preguntas[i].contains(evento.target) === false) {
      preguntas[i].open = false;
    }
  }
}

// Solo se activa si la página actual es "¿Cómo funciona?"
if (comoFunciona) {
  const botonesDePerfil = document.querySelectorAll('.selector-rol .pestana');
  for (let i = 0; i < botonesDePerfil.length; i++) {
    botonesDePerfil[i].addEventListener('click', cambiarPerfil);
  }

  document.addEventListener('click', cerrarPreguntasAlClicarFuera);
}


/* =====================================================================
   19. SOLICITAR ALQUILER (FORMULARIO DEL INQUILINO)
   ===================================================================== */

// Usa la lista de inmuebles del bloque 8
const formularioSolicitud = document.getElementById('formulario-solicitud');

// Fecha de hoy (formato de las cajas de fecha)
function fechaDeHoyParaCaja() {
  const hoy = new Date();
  return hoy.getFullYear() + '-' + conDosCifras(hoy.getMonth() + 1) + '-' + conDosCifras(hoy.getDate());
}

// Enseña el resumen del inmueble que indica la dirección
async function mostrarResumenSolicitud() {
  const parametros = new URLSearchParams(window.location.search);
  const id = parseInt(parametros.get('id'));
  const inmueble = await buscarInmuebleCompleto(id);

  // Si no existe, aviso
  if (inmueble === null) {
    document.getElementById('solicitud-contenido').style.display = 'none';
    document.getElementById('solicitud-no-encontrado').style.display = 'block';
    return;
  }

  // Si ya está alquilado tampoco se puede solicitar
  if (inmueble.estado === 'alquilado') {
    document.getElementById('solicitud-contenido').style.display = 'none';
    document.getElementById('solicitud-alquilado').style.display = 'block';
    return;
  }

  document.title = 'AlquiTech – Solicitar ' + inmueble.titulo;

  document.getElementById('solicitud-imagen').src = inmueble.imagen;
  document.getElementById('solicitud-imagen').alt = inmueble.textoImagen;
  document.getElementById('solicitud-titulo').textContent = inmueble.titulo;
  document.getElementById('solicitud-ciudad').textContent = inmueble.ciudad;
  document.getElementById('solicitud-precio').textContent = inmueble.precio + ' € / mes';

  // Enlaces al detalle del inmueble
  document.getElementById('solicitud-ver-inmueble').href = 'detalle-inmueble.html?id=' + inmueble.id;
  document.getElementById('solicitud-cancelar').href = 'detalle-inmueble.html?id=' + inmueble.id;

  // En el calendario no se pueden elegir días anteriores a hoy
  document.getElementById('fecha-entrada').min = fechaDeHoyParaCaja();
}

// Cuando la persona escribe o elige algo en un campo
function quitarErrorAlEscribirEnSolicitud(evento) {
  quitarError(evento.target.id);
}

// Se ejecuta al pulsar el botón "Enviar solicitud"
function validarSolicitud(evento) {
  evento.preventDefault();

  // Campos del formulario
  const fechaEntrada = document.getElementById('fecha-entrada');
  const duracion = document.getElementById('duracion-solicitud');
  const personas = document.getElementById('personas');
  const ingresos = document.getElementById('ingresos');
  const mensaje = document.getElementById('mensaje-solicitud');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioSolicitud);

  // --- Fecha de entrada ---
  // Las fechas de las cajas tienen el formato 2026-10-31
  if (fechaEntrada.value === '') {
    mostrarError('fecha-entrada', 'error-fecha-entrada', 'Elige la fecha en la que quieres entrar.');
    if (primerError === null) {
      primerError = fechaEntrada;
    }
  } else if (fechaEntrada.value < fechaDeHoyParaCaja()) {
    mostrarError('fecha-entrada', 'error-fecha-entrada', 'La fecha no puede ser anterior a hoy.');
    if (primerError === null) {
      primerError = fechaEntrada;
    }
  }

  // --- Duración (hay que elegir una) ---
  if (duracion.value === '') {
    mostrarError('duracion-solicitud', 'error-duracion-solicitud', 'Selecciona la duración.');
    if (primerError === null) {
      primerError = duracion;
    }
  }

  // --- Personas (número entero, mínimo 1) ---
  if (personas.value.trim() === '') {
    mostrarError('personas', 'error-personas', 'Indica cuántas personas vivirán.');
    if (primerError === null) {
      primerError = personas;
    }
  } else if (esEnteroPositivo(personas.value.trim()) === false) {
    mostrarError('personas', 'error-personas', 'Escribe un número entero (mínimo 1).');
    if (primerError === null) {
      primerError = personas;
    }
  }

  // --- Ingresos ---
  if (ingresos.value.trim() === '') {
    mostrarError('ingresos', 'error-ingresos', 'Indica tus ingresos al mes.');
    if (primerError === null) {
      primerError = ingresos;
    }
  } else if (esNumeroPositivo(ingresos.value.trim()) === false) {
    mostrarError('ingresos', 'error-ingresos', 'Introduce una cantidad mayor que 0.');
    if (primerError === null) {
      primerError = ingresos;
    }
  }

  // --- Mensaje (mínimo 20 caracteres) ---
  if (mensaje.value.trim() === '') {
    mostrarError('mensaje-solicitud', 'error-mensaje-solicitud', 'Escribe un mensaje para el propietario.');
    if (primerError === null) {
      primerError = mensaje;
    }
  } else if (mensaje.value.trim().length < 20) {
    mostrarError('mensaje-solicitud', 'error-mensaje-solicitud', 'El mensaje debe tener al menos 20 caracteres.');
    if (primerError === null) {
      primerError = mensaje;
    }
  }

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien, se envía a la API
  enviarSolicitudALaApi();
}

// Envía la solicitud a la API y, si se guarda, vuelve al panel
async function enviarSolicitudALaApi() {
  const boton = document.getElementById('boton-solicitud');
  const usuario = usuarioConectado();

  // Solo puede solicitar un inquilino que haya iniciado sesión
  if (usuario === null || usuario.id_rol !== 2) {
    mostrarMensajeFormulario('aviso-solicitud', 'Para enviar una solicitud tienes que iniciar sesión como inquilino.', 'error');
    return;
  }

  const parametros = new URLSearchParams(window.location.search);
  const datos = {
    id_inmueble: parseInt(parametros.get('id')),
    id_inquilino: usuario.id_usuario,
    fecha_entrada: document.getElementById('fecha-entrada').value,
    duracion_meses: Number(document.getElementById('duracion-solicitud').value),
    personas: Number(document.getElementById('personas').value.trim()),
    ingresos: Number(document.getElementById('ingresos').value.trim()),
    mensaje: document.getElementById('mensaje-solicitud').value.trim()
  };

  ponerBotonEsperando(boton, 'Enviando...');
  ocultarMensajeFormulario('aviso-solicitud');

  const respuesta = await enviarApi('/api/solicitudes', datos);

  if (respuesta.ok) {
    mostrarMensajeFormulario('aviso-solicitud', 'Solicitud enviada. El propietario te contestará lo antes posible.', 'info');
    formularioSolicitud.reset();
    setTimeout(function () {
      window.location.href = 'dashboard-inquilino.html';
    }, 1500);
    return;
  }

  devolverBoton(boton);
  if (rutaSinHacer(respuesta)) {
    // La ruta todavía no existe
    alert('Solicitud enviada. El propietario te contestará lo antes posible. (Pendiente de conexión con la API)');
    window.location.href = 'dashboard-inquilino.html';
  } else if (respuesta.estado === 0) {
    mostrarMensajeFormulario('aviso-solicitud', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en un momento.', 'error');
  } else {
    mostrarMensajeFormulario('aviso-solicitud', mensajeDeLaApi(respuesta, 'No se ha podido enviar la solicitud. Inténtalo de nuevo.'), 'error');
  }
}

// Solo en solicitar alquiler
if (formularioSolicitud) {
  mostrarResumenSolicitud();

  const idsDeLosCamposSolicitud = ['fecha-entrada', 'duracion-solicitud', 'personas', 'ingresos', 'mensaje-solicitud'];
  for (let i = 0; i < idsDeLosCamposSolicitud.length; i++) {
    const campo = document.getElementById(idsDeLosCamposSolicitud[i]);
    campo.addEventListener('input', quitarErrorAlEscribirEnSolicitud);
    campo.addEventListener('change', quitarErrorAlEscribirEnSolicitud);
  }

  formularioSolicitud.addEventListener('submit', validarSolicitud);
}


/* =====================================================================
   20. SOLICITUDES DE ALQUILER (SOLVENCIA, ACEPTAR O RECHAZAR, DEL PROPIETARIO)
   ===================================================================== */

// Cada solicitud es una tarjeta con data-estado
const listaSolicitudes = document.getElementById('lista-solicitudes');

// --- Solvencia (el "sistema de scoring") ---

// Estrellas de solvencia
function estrellasDeSolvencia(veces) {
  if (veces >= 4) {
    return 5;
  }
  if (veces >= 3) {
    return 4;
  }
  if (veces >= 2.5) {
    return 3;
  }
  if (veces >= 2) {
    return 2;
  }
  return 1;
}

// Devuelve la palabra de la solvencia: alta, media o baja
function palabraDeSolvencia(estrellas) {
  if (estrellas >= 4) {
    return 'Alta';
  }
  if (estrellas === 3) {
    return 'Media';
  }
  return 'Baja';
}

// Escribe en una caja las estrellas
function pintarEstrellas(caja, estrellas) {
  caja.innerHTML = '';

  const llenas = document.createElement('span');
  llenas.className = 'estrellas-llenas';
  llenas.textContent = '★'.repeat(estrellas);

  const vacias = document.createElement('span');
  vacias.className = 'estrellas-vacias';
  vacias.textContent = '★'.repeat(5 - estrellas);

  caja.appendChild(llenas);
  caja.appendChild(vacias);

  // Al pasar el ratón sale "4 de 5 estrellas"
  caja.setAttribute('title', estrellas + ' de 5 estrellas');
  caja.setAttribute('role', 'img');
  caja.setAttribute('aria-label', 'Solvencia: ' + estrellas + ' de 5 estrellas');
}

// Rellena la solvencia de cada tarjeta
function calcularSolvencia() {
  const tarjetas = document.querySelectorAll('.tarjeta-solicitud');

  for (let i = 0; i < tarjetas.length; i++) {
    const ingresos = Number(tarjetas[i].getAttribute('data-ingresos'));
    const alquiler = Number(tarjetas[i].getAttribute('data-alquiler'));

    // Ejemplo: 3400 / 1100 = 3,09..
    const veces = ingresos / alquiler;
    const vecesConComa = veces.toFixed(1).replace('.', ',');

    const estrellas = estrellasDeSolvencia(veces);
    const palabra = palabraDeSolvencia(estrellas);

    // Estrellas junto al nombre y palabra en la fila
    pintarEstrellas(tarjetas[i].querySelector('.solvencia'), estrellas);
    tarjetas[i].querySelector('.nivel-solvencia').textContent = palabra;

    // Explicación del botón "?"
    const nombre = tarjetas[i].getAttribute('data-nombre').split(' ')[0];
    const frase = nombre + ' gana ' + conPuntoDeMiles(ingresos) + ' € al mes y el alquiler cuesta ' +
      conPuntoDeMiles(alquiler) + ' €. Es decir, gana ' + vecesConComa + ' veces lo que cuesta el alquiler.';

    escribirExplicacionSolvencia(tarjetas[i].querySelector('.explicacion-solvencia'), frase, estrellas, nombre);

    // Al pasar el ratón por el "?" se ve la primera frase
    tarjetas[i].querySelector('.ayuda-solvencia').setAttribute('title', frase);
  }
}

// Escribe la explicación que enseña el botón "?": 1
function escribirExplicacionSolvencia(caja, frase, estrellas, nombre) {
  caja.innerHTML = '';

  const parrafo1 = document.createElement('p');
  parrafo1.textContent = frase;

  const parrafo2 = document.createElement('p');
  parrafo2.textContent = 'Cuanto más gana una persona en comparación con el alquiler, más fácil le resulta pagarlo cada mes. Así se reparten las estrellas:';

  caja.appendChild(parrafo1);
  caja.appendChild(parrafo2);

  // Una fila por cada número de estrellas, de 5 a 1
  const textos = ['', 'Gana menos de 2 veces el alquiler', 'Gana entre 2 y 2,5 veces el alquiler',
    'Gana entre 2,5 y 3 veces el alquiler', 'Gana entre 3 y 4 veces el alquiler', 'Gana 4 veces el alquiler o más'];

  const lista = document.createElement('ul');
  lista.className = 'escala-solvencia';

  for (let n = 5; n >= 1; n--) {
    const fila = document.createElement('li');

    const dibujo = document.createElement('span');
    dibujo.className = 'estrellas';
    pintarEstrellas(dibujo, n);

    const texto = document.createElement('span');
    texto.textContent = textos[n];

    fila.appendChild(dibujo);
    fila.appendChild(texto);

    // Marca la fila de esta persona
    if (n === estrellas) {
      fila.className = 'nivel-actual';
      const marca = document.createElement('strong');
      marca.textContent = '← ' + nombre;
      fila.appendChild(marca);
    }

    lista.appendChild(fila);
  }

  caja.appendChild(lista);
}

// Se ejecuta al pulsar el botón "?"
function mostrarExplicacionSolvencia(evento) {
  const boton = evento.currentTarget;
  const explicacion = boton.closest('.tarjeta-solicitud').querySelector('.explicacion-solvencia');

  // hidden es true cuando está escondida: se cambia al contrario
  explicacion.hidden = !explicacion.hidden;

  // Estado para lectores de pantalla
  boton.setAttribute('aria-expanded', explicacion.hidden === false);
}

// Se ejecuta con cualquier clic en la página
function cerrarExplicacionesAlClicarFuera(evento) {
  const tarjetas = document.querySelectorAll('.tarjeta-solicitud');

  for (let i = 0; i < tarjetas.length; i++) {
    const boton = tarjetas[i].querySelector('.ayuda-solvencia');
    const explicacion = tarjetas[i].querySelector('.explicacion-solvencia');

    // contains: true si el elemento clicado está dentro
    const clicEnLaExplicacion = explicacion.contains(evento.target);
    const clicEnSuBoton = boton.contains(evento.target);

    if (clicEnLaExplicacion === false && clicEnSuBoton === false) {
      explicacion.hidden = true;
      boton.setAttribute('aria-expanded', 'false');
    }
  }
}

// --- Contadores y botones ---

// Actualiza el resumen
function actualizarContadoresSolicitudes() {
  const tarjetas = document.querySelectorAll('.tarjeta-solicitud');

  let pendientes = 0;
  let aceptadas = 0;
  let rechazadas = 0;

  for (let i = 0; i < tarjetas.length; i++) {
    const estado = tarjetas[i].getAttribute('data-estado');

    if (estado === 'pendiente') {
      pendientes++;
    } else if (estado === 'aceptada') {
      aceptadas++;
    } else if (estado === 'rechazada') {
      rechazadas++;
    }
  }

  document.getElementById('contador-pendientes').textContent = pendientes;
  document.getElementById('contador-aceptadas').textContent = aceptadas;
  document.getElementById('contador-rechazadas').textContent = rechazadas;
  document.getElementById('contador-total').textContent = tarjetas.length;

  // Si no hay ninguna tarjeta, se enseña el mensaje
  if (tarjetas.length === 0) {
    document.getElementById('sin-solicitudes').style.display = 'block';
  } else {
    document.getElementById('sin-solicitudes').style.display = 'none';
  }
}

// Cambia una tarjeta a "Aceptada" o "Rechazada"
function responderSolicitud(tarjeta, nuevoEstado, textoEstado, frase) {
  tarjeta.setAttribute('data-estado', nuevoEstado);

  const insignia = tarjeta.querySelector('.estado-solicitud');
  insignia.textContent = textoEstado;
  insignia.className = clasesDeInsignia(textoEstado) + ' estado-solicitud';

  // Se quitan los botones y se pone la frase en su lugar
  const acciones = tarjeta.querySelector('.acciones-solicitud');
  acciones.innerHTML = '';

  const nota = document.createElement('p');
  nota.className = 'nota-solicitud';
  nota.textContent = frase + ' el ' + fechaDeHoy() + '.';
  acciones.appendChild(nota);

  actualizarContadoresSolicitudes();
}

// Guarda la respuesta en la API si la tarjeta viene de la API
async function guardarRespuestaSolicitud(tarjeta, nuevoEstado) {
  const id = tarjeta.getAttribute('data-id');
  if (id === null) {
    return true;
  }

  // Mientras se guarda, los dos botones se desactivan
  const botones = tarjeta.querySelectorAll('.acciones-solicitud button');
  for (let i = 0; i < botones.length; i++) {
    botones[i].disabled = true;
  }

  const respuesta = await cambiarApi('/api/solicitudes/' + id, { estado: nuevoEstado });

  for (let i = 0; i < botones.length; i++) {
    botones[i].disabled = false;
  }

  if (respuesta.ok || rutaSinHacer(respuesta)) {
    return true;
  }
  if (respuesta.estado === 0) {
    alert('No se ha podido conectar con el servidor. Inténtalo de nuevo en un momento.');
  } else {
    alert(mensajeDeLaApi(respuesta, 'No se ha podido guardar tu respuesta. Inténtalo de nuevo.'));
  }
  return false;
}

// Se ejecuta al pulsar "Aceptar"
async function aceptarSolicitud(evento) {
  // Tarjeta del botón pulsado
  const tarjeta = evento.currentTarget.closest('.tarjeta-solicitud');
  const nombre = tarjeta.getAttribute('data-nombre');

  if (confirm('¿Quieres aceptar la solicitud de ' + nombre + '?')) {
    if (await guardarRespuestaSolicitud(tarjeta, 'aceptada')) {
      responderSolicitud(tarjeta, 'aceptada', 'Aceptada', 'Aceptaste esta solicitud');
    }
  }
}

// Se ejecuta al pulsar "Rechazar"
async function rechazarSolicitud(evento) {
  const tarjeta = evento.currentTarget.closest('.tarjeta-solicitud');
  const nombre = tarjeta.getAttribute('data-nombre');

  if (confirm('¿Quieres rechazar la solicitud de ' + nombre + '?')) {
    if (await guardarRespuestaSolicitud(tarjeta, 'rechazada')) {
      responderSolicitud(tarjeta, 'rechazada', 'Rechazada', 'Rechazaste esta solicitud');
    }
  }
}

// Activa los botones de una tarjeta
function activarTarjetaSolicitud(tarjeta) {
  tarjeta.querySelector('.ayuda-solvencia').addEventListener('click', mostrarExplicacionSolvencia);

  const aceptar = tarjeta.querySelector('.boton-aceptar');
  if (aceptar) {
    aceptar.addEventListener('click', aceptarSolicitud);
    tarjeta.querySelector('.boton-rechazar').addEventListener('click', rechazarSolicitud);
  }
}

// --- Solicitudes de la API ---
// GET /api/solicitudes?propietario=:id devuelve las solicitudes de los inmuebles del propietario

// Crea un párrafo de la cuadrícula de datos
function crearDatoSolicitud(etiqueta, valor) {
  const parrafo = document.createElement('p');
  parrafo.className = 'dato-reserva';
  const span = document.createElement('span');
  span.textContent = etiqueta;
  const fuerte = document.createElement('strong');
  fuerte.textContent = valor;
  parrafo.appendChild(span);
  parrafo.appendChild(document.createTextNode(' '));
  parrafo.appendChild(fuerte);
  return parrafo;
}

// Añade a la solicitud los campos que usa la web: inmueble, precio, inquilino y ciudad
function completarSolicitud(dato, inmuebles) {
  if (!dato.inmueble) {
    dato.inmueble = dato.inmueble_titulo;
  }
  if (!dato.precio) {
    dato.precio = dato.inmueble_precio;
  }
  if (!dato.inquilino) {
    dato.inquilino = nombreCompleto(dato.inquilino_nombre, dato.inquilino_apellidos);
  }
  if (!dato.ciudad) {
    dato.ciudad = '';
    for (let i = 0; i < inmuebles.length; i++) {
      if (inmuebles[i].id_inmueble === dato.id_inmueble) {
        dato.ciudad = inmuebles[i].ciudad;
      }
    }
  }
}

// Crea una tarjeta de solicitud igual que las del HTML
function crearTarjetaSolicitud(dato) {
  // El estado llega en minúsculas y la insignia lo enseña con mayúscula
  const textoEstado = dato.estado.charAt(0).toUpperCase() + dato.estado.substring(1);

  const tarjeta = document.createElement('section');
  tarjeta.className = 'seccion-dashboard tarjeta-solicitud';
  tarjeta.setAttribute('data-id', dato.id_solicitud);
  tarjeta.setAttribute('data-estado', dato.estado);
  tarjeta.setAttribute('data-nombre', dato.inquilino);
  tarjeta.setAttribute('data-ingresos', Math.round(Number(dato.ingresos)));
  tarjeta.setAttribute('data-alquiler', Math.round(Number(dato.precio)));

  // Cabecera: nombre, estrellas e insignia del estado
  const cabecera = document.createElement('div');
  cabecera.className = 'cabecera-seccion';
  const nombre = document.createElement('div');
  nombre.className = 'nombre-solicitud';
  const titulo = document.createElement('h3');
  titulo.textContent = dato.inquilino;
  const estrellas = document.createElement('span');
  estrellas.className = 'estrellas solvencia';
  nombre.appendChild(titulo);
  nombre.appendChild(estrellas);
  const insignia = document.createElement('span');
  insignia.className = clasesDeInsignia(textoEstado) + ' estado-solicitud';
  insignia.textContent = textoEstado;
  cabecera.appendChild(nombre);
  cabecera.appendChild(insignia);
  tarjeta.appendChild(cabecera);

  // Datos de la solicitud
  const cuadricula = document.createElement('div');
  cuadricula.className = 'cuadricula-datos';
  // El inmueble con su ciudad
  let textoInmueble = dato.inmueble;
  if (dato.ciudad) {
    textoInmueble = dato.inmueble + ', ' + dato.ciudad;
  }
  cuadricula.appendChild(crearDatoSolicitud('Inmueble', textoInmueble));
  cuadricula.appendChild(crearDatoSolicitud('Enviada el', fechaDeLaApi(dato.creado_en)));
  cuadricula.appendChild(crearDatoSolicitud('Fecha de entrada', fechaDeLaApi(dato.fecha_entrada)));
  cuadricula.appendChild(crearDatoSolicitud('Duración', dato.duracion_meses + ' meses'));
  cuadricula.appendChild(crearDatoSolicitud('Personas', dato.personas));
  cuadricula.appendChild(crearDatoSolicitud('Ingresos al mes', precioDeLaApi(dato.ingresos) + ' €'));

  // Fila de la solvencia, con el botón "?"
  const filaSolvencia = document.createElement('p');
  filaSolvencia.className = 'dato-reserva';
  const etiqueta = document.createElement('span');
  etiqueta.textContent = 'Solvencia ';
  const ayuda = document.createElement('button');
  ayuda.type = 'button';
  ayuda.className = 'ayuda-solvencia';
  ayuda.setAttribute('aria-expanded', 'false');
  ayuda.setAttribute('aria-label', '¿Cómo se calcula la solvencia?');
  ayuda.textContent = '?';
  etiqueta.appendChild(ayuda);
  const nivel = document.createElement('strong');
  nivel.className = 'nivel-solvencia';
  filaSolvencia.appendChild(etiqueta);
  filaSolvencia.appendChild(document.createTextNode(' '));
  filaSolvencia.appendChild(nivel);
  cuadricula.appendChild(filaSolvencia);
  tarjeta.appendChild(cuadricula);

  // Explicación de la solvencia
  const explicacion = document.createElement('div');
  explicacion.className = 'explicacion-solvencia';
  explicacion.hidden = true;
  tarjeta.appendChild(explicacion);

  // Mensaje del inquilino, entre comillas
  const mensaje = document.createElement('p');
  mensaje.className = 'texto-seccion mensaje-solicitud';
  mensaje.textContent = '"' + dato.mensaje + '"';
  tarjeta.appendChild(mensaje);

  // Botones o la frase de la respuesta
  const acciones = document.createElement('div');
  acciones.className = 'acciones-solicitud';
  if (dato.estado === 'pendiente') {
    const aceptar = document.createElement('button');
    aceptar.type = 'button';
    aceptar.className = 'boton boton-primario boton-aceptar';
    aceptar.textContent = 'Aceptar';
    const rechazar = document.createElement('button');
    rechazar.type = 'button';
    rechazar.className = 'boton boton-secundario boton-rechazar';
    rechazar.textContent = 'Rechazar';
    acciones.appendChild(aceptar);
    acciones.appendChild(rechazar);
  } else {
    const nota = document.createElement('p');
    nota.className = 'nota-solicitud';
    if (dato.estado === 'aceptada') {
      nota.textContent = 'Aceptaste esta solicitud.';
    } else {
      nota.textContent = 'Rechazaste esta solicitud.';
    }
    acciones.appendChild(nota);
  }
  tarjeta.appendChild(acciones);

  return tarjeta;
}

// Cambia las tarjetas de prueba por las solicitudes de la API
async function cargarSolicitudesDeLaApi() {
  const usuario = usuarioConectado();
  if (usuario === null || usuario.id_rol !== 1) {
    return;
  }

  const respuesta = await pedirApi('/api/solicitudes?propietario=' + usuario.id_usuario);
  if (respuesta.ok === false || Array.isArray(respuesta.datos) === false) {
    return;
  }

  // La ciudad se busca en la lista de inmuebles
  const respuestaInmuebles = await pedirApi('/api/inmuebles');
  let inmuebles = [];
  if (respuestaInmuebles.ok && Array.isArray(respuestaInmuebles.datos)) {
    inmuebles = respuestaInmuebles.datos;
  }

  listaSolicitudes.innerHTML = '';
  for (let i = 0; i < respuesta.datos.length; i++) {
    completarSolicitud(respuesta.datos[i], inmuebles);
    const tarjeta = crearTarjetaSolicitud(respuesta.datos[i]);
    listaSolicitudes.appendChild(tarjeta);
    activarTarjetaSolicitud(tarjeta);
  }

  calcularSolvencia();
  actualizarContadoresSolicitudes();
}

// Solo en solicitudes
if (listaSolicitudes) {
  // Primero las tarjetas de prueba del HTML
  calcularSolvencia();
  actualizarContadoresSolicitudes();

  const tarjetasDePrueba = document.querySelectorAll('.tarjeta-solicitud');
  for (let i = 0; i < tarjetasDePrueba.length; i++) {
    activarTarjetaSolicitud(tarjetasDePrueba[i]);
  }

  document.addEventListener('click', cerrarExplicacionesAlClicarFuera);

  // Después, si la API responde, se cambian por las de verdad
  cargarSolicitudesDeLaApi();
}


/* =====================================================================
   21. RECUPERAR CONTRASEÑA
   ===================================================================== */

const formularioRecuperar = document.getElementById('formulario-recuperar');

// Cuando la persona escribe, se quita el error
function quitarErrorAlEscribirEnRecuperar(evento) {
  quitarError(evento.target.id);
}

// Se ejecuta al pulsar "Enviar enlace"
function validarRecuperar(evento) {
  evento.preventDefault();

  const email = document.getElementById('email-recuperar');

  limpiarErrores(formularioRecuperar);

  if (email.value.trim() === '') {
    mostrarError('email-recuperar', 'error-email-recuperar', 'El correo electrónico es obligatorio.');
    email.focus();
    return;
  }

  if (esEmailValido(email.value.trim()) === false) {
    mostrarError('email-recuperar', 'error-email-recuperar', 'Introduce un correo válido, por ejemplo correo@ejemplo.com.');
    email.focus();
    return;
  }

  // Todo correcto. Pendiente: el backend enviará el correo
  document.getElementById('recuperar-correo').textContent = email.value.trim();
  formularioRecuperar.style.display = 'none';
  document.getElementById('recuperar-enviado').style.display = 'block';
}

// Solo en recuperar contraseña
if (formularioRecuperar) {
  document.getElementById('email-recuperar').addEventListener('input', quitarErrorAlEscribirEnRecuperar);
  formularioRecuperar.addEventListener('submit', validarRecuperar);
}


/* =====================================================================
   22. SUBIR JUSTIFICANTE (INQUILINO)
   ===================================================================== */

const formularioJustificante = document.getElementById('formulario-justificante');

// Cuando la persona escribe o elige algo en un campo
function quitarErrorAlEscribirEnJustificante(evento) {
  quitarError(evento.target.id);
}

// Se ejecuta al pulsar "Enviar justificante"
function validarJustificante(evento) {
  evento.preventDefault();

  // Campos del formulario
  const fechaPago = document.getElementById('fecha-pago');
  const metodo = document.getElementById('metodo-pago');
  const archivo = document.getElementById('archivo-justificante');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioJustificante);

  // --- Fecha del pago ---
  // Se comparan como texto, igual que en "Solicitar alquiler"
  if (fechaPago.value === '') {
    mostrarError('fecha-pago', 'error-fecha-pago', 'Indica la fecha en la que pagaste.');
    if (primerError === null) {
      primerError = fechaPago;
    }
  } else if (fechaPago.value > fechaDeHoyParaCaja()) {
    mostrarError('fecha-pago', 'error-fecha-pago', 'La fecha del pago no puede ser posterior a hoy.');
    if (primerError === null) {
      primerError = fechaPago;
    }
  }

  // --- Forma de pago (hay que elegir una) ---
  if (metodo.value === '') {
    mostrarError('metodo-pago', 'error-metodo-pago', 'Selecciona cómo has pagado.');
    if (primerError === null) {
      primerError = metodo;
    }
  }

  // --- Archivo (imagen o PDF) ---
  if (archivo.files.length === 0) {
    mostrarError('archivo-justificante', 'error-archivo-justificante', 'Selecciona el archivo del justificante.');
    if (primerError === null) {
      primerError = archivo;
    }
  } else {
    const tipo = archivo.files[0].type;
    if (tipo.indexOf('image/') !== 0 && tipo !== 'application/pdf') {
      mostrarError('archivo-justificante', 'error-archivo-justificante', 'El archivo tiene que ser una imagen o un PDF.');
      if (primerError === null) {
        primerError = archivo;
      }
    }
  }

  // Si hay algún error
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien: aviso y vuelta a los pagos
  alert('Justificante enviado. El propietario confirmará el pago. (Pendiente de conexión con la API)');
  window.location.href = 'pagos-inquilino.html';
}

// Solo en subir justificante
if (formularioJustificante) {
  // En el calendario no se pueden elegir días posteriores a hoy
  document.getElementById('fecha-pago').max = fechaDeHoyParaCaja();

  const idsDeLosCamposJustificante = ['fecha-pago', 'metodo-pago', 'archivo-justificante'];
  for (let i = 0; i < idsDeLosCamposJustificante.length; i++) {
    const campo = document.getElementById(idsDeLosCamposJustificante[i]);
    campo.addEventListener('input', quitarErrorAlEscribirEnJustificante);
    campo.addEventListener('change', quitarErrorAlEscribirEnJustificante);
  }

  formularioJustificante.addEventListener('submit', validarJustificante);
}


/* =====================================================================
   23. CONFIRMAR PAGO (PROPIETARIO)
   ===================================================================== */

// Los cambios solo se ven en pantalla
const enlacesConfirmarPago = document.querySelectorAll('.confirmar-pago');

// Pone el punto de los miles: 2550 pasa a ser "2.550"
function conPuntoDeMiles(numero) {
  const texto = '' + numero;
  if (texto.length <= 3) {
    return texto;
  }
  return texto.substring(0, texto.length - 3) + '.' + texto.substring(texto.length - 3);
}

// Recalcula el resumen
function actualizarResumenPagos() {
  const filas = document.querySelectorAll('#cuerpo-tabla-pagos tr');

  let pendientes = 0;
  let importePendiente = 0;
  let cobrados = 0;
  let totalCobrado = 0;

  for (let i = 0; i < filas.length; i++) {
    const importe = Number(filas[i].getAttribute('data-importe'));

    if (filas[i].getAttribute('data-estado') === 'pendiente') {
      pendientes++;
      importePendiente = importePendiente + importe;
    } else {
      cobrados++;
      totalCobrado = totalCobrado + importe;
    }
  }

  document.getElementById('pagos-pendientes').textContent = pendientes;
  document.getElementById('importe-pendiente').textContent = conPuntoDeMiles(importePendiente) + ' € sin confirmar';
  document.getElementById('pagos-cobrados').textContent = cobrados;
  document.getElementById('total-cobrado').textContent = conPuntoDeMiles(totalCobrado) + ' €';
}

// Se ejecuta al pulsar "Confirmar" en un pago pendiente
function confirmarPago(evento) {
  // Es un enlace: se evita que suba al principio de la página
  evento.preventDefault();

  const enlace = evento.currentTarget;
  const fila = enlace.closest('tr');
  const inquilino = enlace.getAttribute('data-inquilino');

  if (confirm('¿Confirmas que has recibido el pago de ' + inquilino + '?') === false) {
    return;
  }

  // La fila pasa a "pagado"
  fila.setAttribute('data-estado', 'pagado');

  // Fecha de cobro: hoy
  const celdaFecha = fila.querySelector('.fecha-cobro');
  celdaFecha.textContent = fechaDeHoy();
  celdaFecha.classList.remove('vacio');

  // Insignia en verde
  const insignia = fila.querySelector('.insignia');
  insignia.textContent = 'Pagado';
  insignia.className = clasesDeInsignia('Pagado');

  // El enlace "Confirmar" pasa a ser "Justificante"
  enlace.textContent = 'Justificante';
  enlace.classList.remove('confirmar-pago');
  enlace.removeEventListener('click', confirmarPago);

  actualizarResumenPagos();
}

// Solo se activa si la página tiene pagos para confirmar
if (enlacesConfirmarPago.length > 0) {
  for (let i = 0; i < enlacesConfirmarPago.length; i++) {
    enlacesConfirmarPago[i].addEventListener('click', confirmarPago);
  }
}


/* =====================================================================
   24. MI PERFIL (DATOS PERSONALES Y CAMBIAR CONTRASEÑA)
   ===================================================================== */

// Perfil del propietario y del inquilino
const formularioPerfil = document.getElementById('formulario-perfil');
const formularioContrasena = document.getElementById('formulario-contrasena');

// Cuando la persona escribe en un campo
function quitarErrorAlEscribirEnPerfil(evento) {
  quitarError(evento.target.id);
}

// Se ejecuta al pulsar "Guardar cambios"
function validarPerfil(evento) {
  evento.preventDefault();

  // Campos del formulario
  const nombre = document.getElementById('nombre-perfil');
  const apellidos = document.getElementById('apellidos-perfil');
  const email = document.getElementById('email-perfil');
  const telefono = document.getElementById('telefono-perfil');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioPerfil);

  // --- Nombre ---
  if (nombre.value.trim() === '') {
    mostrarError('nombre-perfil', 'error-nombre-perfil', 'El nombre es obligatorio.');
    if (primerError === null) {
      primerError = nombre;
    }
  } else if (esNombreValido(nombre.value.trim()) === false) {
    mostrarError('nombre-perfil', 'error-nombre-perfil', 'Introduce un nombre válido (mínimo 2 letras).');
    if (primerError === null) {
      primerError = nombre;
    }
  }

  // --- Apellidos ---
  if (apellidos.value.trim() === '') {
    mostrarError('apellidos-perfil', 'error-apellidos-perfil', 'Los apellidos son obligatorios.');
    if (primerError === null) {
      primerError = apellidos;
    }
  } else if (esNombreValido(apellidos.value.trim()) === false) {
    mostrarError('apellidos-perfil', 'error-apellidos-perfil', 'Introduce unos apellidos válidos (mínimo 2 letras).');
    if (primerError === null) {
      primerError = apellidos;
    }
  }

  // --- Correo electrónico ---
  if (email.value.trim() === '') {
    mostrarError('email-perfil', 'error-email-perfil', 'El correo electrónico es obligatorio.');
    if (primerError === null) {
      primerError = email;
    }
  } else if (esEmailValido(email.value.trim()) === false) {
    mostrarError('email-perfil', 'error-email-perfil', 'Introduce un correo válido, por ejemplo correo@ejemplo.com.');
    if (primerError === null) {
      primerError = email;
    }
  }

  // --- Teléfono (opcional) ---
  if (telefono.value.trim() !== '' && esTelefonoValido(telefono.value.trim()) === false) {
    mostrarError('telefono-perfil', 'error-telefono-perfil', 'Introduce un teléfono válido de 9 cifras.');
    if (primerError === null) {
      primerError = telefono;
    }
  }

  // Si hay algún error: el cursor va al primero y no se guarda
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien, se guardan en la API
  guardarPerfilEnLaApi();
}

// Guarda los datos personales en la API
async function guardarPerfilEnLaApi() {
  const boton = document.getElementById('boton-guardar-perfil');
  const usuario = usuarioConectado();

  const datos = {
    nombre: document.getElementById('nombre-perfil').value.trim(),
    apellidos: document.getElementById('apellidos-perfil').value.trim(),
    email: document.getElementById('email-perfil').value.trim(),
    telefono: document.getElementById('telefono-perfil').value.trim()
  };

  // Sin sesión iniciada: como antes, solo se cambia la cabecera
  if (usuario === null) {
    cambiarCabeceraConElPerfil(datos);
    alert('Datos guardados correctamente. (Pendiente de conexión con la API)');
    return;
  }

  ponerBotonEsperando(boton, 'Guardando...');
  ocultarMensajeFormulario('mensaje-perfil');

  const respuesta = await cambiarApi('/api/usuarios/' + usuario.id_usuario, datos);
  devolverBoton(boton);

  if (respuesta.ok) {
    // Se actualiza también el usuario guardado en el navegador
    usuario.nombre = datos.nombre;
    usuario.apellidos = datos.apellidos;
    usuario.email = datos.email;
    usuario.telefono = datos.telefono;
    guardarUsuario(usuario);
    cambiarCabeceraConElPerfil(datos);
    mostrarMensajeFormulario('mensaje-perfil', 'Datos guardados.', 'info');
    return;
  }

  if (rutaSinHacer(respuesta)) {
    cambiarCabeceraConElPerfil(datos);
    alert('Datos guardados correctamente. (Pendiente de conexión con la API)');
  } else if (respuesta.estado === 0) {
    mostrarMensajeFormulario('mensaje-perfil', 'No se ha podido conectar con el servidor. Inténtalo de nuevo en un momento.', 'error');
  } else {
    // Por ejemplo, si el correo ya lo usa otra cuenta, el backend lo explica en su mensaje
    mostrarMensajeFormulario('mensaje-perfil', mensajeDeLaApi(respuesta, 'No se han podido guardar los datos. Inténtalo de nuevo.'), 'error');
  }
}

// La cabecera muestra los datos nuevos
function cambiarCabeceraConElPerfil(datos) {
  const nombreNuevo = datos.nombre;
  const apellidosNuevos = datos.apellidos;

  document.getElementById('nombre-usuario').textContent = nombreNuevo;
  document.getElementById('submenu-nombre').textContent = nombreNuevo + ' ' + apellidosNuevos;

  // Iniciales nuevas
  const inicialesNuevas = (nombreNuevo.charAt(0) + apellidosNuevos.charAt(0)).toUpperCase();
  document.getElementById('boton-perfil').setAttribute('data-iniciales', inicialesNuevas);
  pintarFotoDePerfil();
  document.getElementById('submenu-email').textContent = datos.email;
}

// Se ejecuta al pulsar "Cambiar contraseña"
function validarCambioContrasena(evento) {
  evento.preventDefault();

  const actual = document.getElementById('contrasena-actual');
  const nueva = document.getElementById('contrasena-nueva');
  const repetida = document.getElementById('confirmar-contrasena-nueva');

  // Primer campo con error
  let primerError = null;

  limpiarErrores(formularioContrasena);

  // --- Contraseña actual ---
  if (actual.value === '') {
    mostrarError('contrasena-actual', 'error-contrasena-actual', 'Escribe tu contraseña actual.');
    if (primerError === null) {
      primerError = actual;
    }
  }

  // --- Contraseña nueva ---
  if (nueva.value.length < 6) {
    mostrarError('contrasena-nueva', 'error-contrasena-nueva', 'La contraseña nueva debe tener al menos 6 caracteres.');
    if (primerError === null) {
      primerError = nueva;
    }
  } else if (nueva.value === actual.value) {
    mostrarError('contrasena-nueva', 'error-contrasena-nueva', 'La contraseña nueva tiene que ser distinta de la actual.');
    if (primerError === null) {
      primerError = nueva;
    }
  }

  // --- Repetir la contraseña nueva (tiene que ser igual) ---
  if (repetida.value !== nueva.value) {
    mostrarError('confirmar-contrasena-nueva', 'error-confirmar-contrasena-nueva', 'Las contraseñas no coinciden.');
    if (primerError === null) {
      primerError = repetida;
    }
  }

  // Si hay algún error: el cursor va al primero y no se cambia
  if (primerError !== null) {
    primerError.focus();
    return;
  }

  // Si todo está bien
  alert('Contraseña cambiada correctamente. (Pendiente de conexión con la API)');
  formularioContrasena.reset();
}

// Solo se activa si la página actual es "Mi perfil"
if (formularioPerfil) {
  const idsDeLosCamposPerfil = ['nombre-perfil', 'apellidos-perfil', 'email-perfil', 'telefono-perfil', 'contrasena-actual', 'contrasena-nueva', 'confirmar-contrasena-nueva'];
  for (let i = 0; i < idsDeLosCamposPerfil.length; i++) {
    document.getElementById(idsDeLosCamposPerfil[i]).addEventListener('input', quitarErrorAlEscribirEnPerfil);
  }

  formularioPerfil.addEventListener('submit', validarPerfil);
  formularioContrasena.addEventListener('submit', validarCambioContrasena);
}


/* =====================================================================
   25. MENÚ DE PERFIL DE LA CABECERA (PROPIETARIO E INQUILINO)
   ===================================================================== */

// El botón con las iniciales abre y cierra el submenú
const botonPerfil = document.getElementById('boton-perfil');
const submenuPerfil = document.getElementById('submenu-perfil');

// Abre el submenú si está cerrado y lo cierra si está abierto
function abrirOCerrarSubmenu() {
  submenuPerfil.hidden = !submenuPerfil.hidden;

  // Estado para lectores de pantalla
  botonPerfil.setAttribute('aria-expanded', submenuPerfil.hidden === false);
}

// Cierra el submenú
function cerrarSubmenu() {
  submenuPerfil.hidden = true;
  botonPerfil.setAttribute('aria-expanded', 'false');
}

// Se ejecuta con cualquier clic en la página
function cerrarSubmenuAlClicarFuera(evento) {
  if (botonPerfil.contains(evento.target) === false && submenuPerfil.contains(evento.target) === false) {
    cerrarSubmenu();
  }
}

// Se ejecuta al pulsar una tecla
function cerrarSubmenuConEscape(evento) {
  if (evento.key === 'Escape' && submenuPerfil.hidden === false) {
    cerrarSubmenu();
    botonPerfil.focus();
  }
}

// Si alguien ha iniciado sesión
function pintarUsuarioConectado() {
  const usuario = usuarioConectado();
  if (usuario === null) {
    return;
  }

  // Iniciales: primera letra del nombre y primera de los apellidos
  const iniciales = (usuario.nombre.charAt(0) + usuario.apellidos.charAt(0)).toUpperCase();

  document.getElementById('nombre-usuario').textContent = usuario.nombre;
  document.getElementById('submenu-nombre').textContent = usuario.nombre + ' ' + usuario.apellidos;
  document.getElementById('submenu-email').textContent = usuario.email;
  botonPerfil.setAttribute('data-iniciales', iniciales);
  botonPerfil.textContent = iniciales;

  const nombrePerfil = document.getElementById('nombre-perfil');
  if (nombrePerfil) {
    nombrePerfil.value = usuario.nombre;
    document.getElementById('apellidos-perfil').value = usuario.apellidos;
    document.getElementById('email-perfil').value = usuario.email;
    // El login no devuelve el teléfono
    if (typeof usuario.telefono === 'string') {
      document.getElementById('telefono-perfil').value = usuario.telefono;
    }
  }
}

// "Cerrar sesión" borra el usuario guardado en el navegador
function cerrarSesion() {
  borrarUsuario();
}

// Solo en las páginas privadas
if (botonPerfil) {
  botonPerfil.addEventListener('click', abrirOCerrarSubmenu);
  document.addEventListener('click', cerrarSubmenuAlClicarFuera);
  document.addEventListener('keydown', cerrarSubmenuConEscape);
  pintarUsuarioConectado();

  const enlacesCerrarSesion = document.querySelectorAll('.cerrar-sesion');
  for (let i = 0; i < enlacesCerrarSesion.length; i++) {
    enlacesCerrarSesion[i].addEventListener('click', cerrarSesion);
  }
}


/* =====================================================================
   26. FOTO DE PERFIL (GUARDARLA EN EL NAVEGADOR Y ENSEÑARLA EN LA CABECERA)
   ===================================================================== */

// Foto guardada en el navegador (localStorage). Pendiente: subirla al servidor

// Tamaño máximo de la foto: 2 MB
const TAMANO_MAXIMO_FOTO = 2 * 1024 * 1024;

// Clave de la foto según la cuenta
function claveFotoDePerfil() {
  const rol = document.querySelector('.menu-perfil').getAttribute('data-rol');
  return 'alquitech-foto-' + rol;
}

// Devuelve la foto guardada, o null si no hay
function leerFotoDePerfil() {
  try {
    return localStorage.getItem(claveFotoDePerfil());
  } catch (error) {
    return null;
  }
}

// Escribe dentro de una caja la foto o
function pintarFotoOIniciales(caja, foto, iniciales) {
  caja.innerHTML = '';

  if (foto === null) {
    caja.textContent = iniciales;
    caja.classList.remove('con-foto');
    return;
  }

  const imagen = document.createElement('img');
  imagen.src = foto;
  // alt vacío: es decorativa
  imagen.alt = '';
  caja.appendChild(imagen);
  caja.classList.add('con-foto');
}

// Pinta la foto en el botón de la cabecera y
function pintarFotoDePerfil() {
  const foto = leerFotoDePerfil();
  const iniciales = botonPerfil.getAttribute('data-iniciales');

  pintarFotoOIniciales(botonPerfil, foto, iniciales);

  const vistaPrevia = document.getElementById('vista-foto-perfil');
  if (vistaPrevia) {
    pintarFotoOIniciales(vistaPrevia, foto, iniciales);
    document.getElementById('quitar-foto-perfil').hidden = (foto === null);
  }
}

// Se ejecuta al pulsar "Cambiar foto"
function abrirSelectorDeFoto() {
  document.getElementById('archivo-foto-perfil').click();
}

// Se ejecuta cuando se elige un archivo
function cambiarFotoDePerfil(evento) {
  const campo = evento.target;
  quitarError('archivo-foto-perfil');

  // Si se ha cerrado el selector sin elegir nada
  if (campo.files.length === 0) {
    return;
  }

  const archivo = campo.files[0];

  // Solo JPG, PNG o WebP
  const tiposPermitidos = ['image/jpeg', 'image/png', 'image/webp'];
  if (tiposPermitidos.indexOf(archivo.type) === -1) {
    mostrarError('archivo-foto-perfil', 'error-archivo-foto-perfil', 'La foto tiene que ser JPG, PNG o WebP.');
    campo.value = '';
    return;
  }

  // Como máximo 2 MB
  if (archivo.size > TAMANO_MAXIMO_FOTO) {
    mostrarError('archivo-foto-perfil', 'error-archivo-foto-perfil', 'La foto pesa demasiado: como máximo 2 MB.');
    campo.value = '';
    return;
  }

  // FileReader lee el archivo y lo convierte en texto
  const lector = new FileReader();

  lector.onload = function () {
    try {
      localStorage.setItem(claveFotoDePerfil(), lector.result);
    } catch (error) {
      // Por ejemplo, si el almacén del navegador está lleno
      mostrarError('archivo-foto-perfil', 'error-archivo-foto-perfil', 'No se ha podido guardar la foto en este navegador. Prueba con una más pequeña.');
      return;
    }
    pintarFotoDePerfil();
  };

  lector.readAsDataURL(archivo);

  // Vacía el campo de archivo
  campo.value = '';
}

// Se ejecuta al pulsar "Quitar foto"
function quitarFotoDePerfil() {
  try {
    localStorage.removeItem(claveFotoDePerfil());
  } catch (error) {
    // Si localStorage no funciona, tampoco había foto guardada
  }
  quitarError('archivo-foto-perfil');
  pintarFotoDePerfil();
}

// En todas las páginas del propietario y del inquilino
if (botonPerfil) {
  pintarFotoDePerfil();
}

// Solo en "Mi perfil": los botones de cambiar y quitar la foto
const botonCambiarFoto = document.getElementById('cambiar-foto-perfil');

if (botonCambiarFoto) {
  botonCambiarFoto.addEventListener('click', abrirSelectorDeFoto);
  document.getElementById('archivo-foto-perfil').addEventListener('change', cambiarFotoDePerfil);
  document.getElementById('quitar-foto-perfil').addEventListener('click', quitarFotoDePerfil);
}


/* =====================================================================
   27. AVISO DE PROYECTO ACADÉMICO (VENTANA AL ENTRAR)
   ===================================================================== */

// Aviso de proyecto académico, una vez por sesión

const claveAvisoVisto = 'alquitech-aviso-visto';

// Devuelve true si en esta sesión ya se ha cerrado el aviso
function avisoYaVisto() {
  try {
    return sessionStorage.getItem(claveAvisoVisto) === 'si';
  } catch (error) {
    return false;
  }
}

// Quita la ventana del aviso
function quitarAviso() {
  const fondo = document.getElementById('aviso-proyecto');
  if (fondo) {
    fondo.remove();
  }
  document.body.classList.remove('aviso-abierto');
}

// Cierra el aviso y apunta que ya se ha visto
function cerrarAviso() {
  const fondo = document.getElementById('aviso-proyecto');
  if (!fondo || fondo.classList.contains('aviso-cerrando')) {
    return;
  }

  // Sin animación si se pide "reducir movimiento"
  const sinAnimaciones = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (sinAnimaciones) {
    quitarAviso();
  } else {
    fondo.classList.add('aviso-cerrando');
    fondo.addEventListener('animationend', quitarAviso);
    setTimeout(quitarAviso, 400);
  }

  try {
    sessionStorage.setItem(claveAvisoVisto, 'si');
  } catch (error) {
    // Si no se puede guardar
  }
}

// Crea la ventana del aviso y la añade a la página
function mostrarAviso() {
  // Fondo oscuro que tapa la web
  const fondo = document.createElement('div');
  fondo.className = 'aviso-fondo';
  fondo.id = 'aviso-proyecto';

  // Contenido de la ventana
  fondo.innerHTML =
    '<div class="aviso-ventana" role="dialog" aria-modal="true" aria-labelledby="aviso-titulo" aria-describedby="aviso-texto">' +
      '<img class="aviso-logo" src="../IMG/alquitech-logo-claro.png" alt="AlquiTech">' +
      '<span class="aviso-etiqueta">Proyecto académico</span>' +
      '<h2 class="aviso-titulo" id="aviso-titulo">Esto es una web de demostración</h2>' +
      '<p class="aviso-texto" id="aviso-texto">AlquiTech es el proyecto final del CFGS en Desarrollo de Aplicaciones Web. ' +
        'Los pisos, precios y usuarios son ficticios.</p>' +
      // Icono de alerta dibujado con SVG
      '<p class="aviso-importante">' +
        '<svg class="aviso-icono" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.5v.5"/></svg>' +
        'No introduzcas datos personales reales.' +
      '</p>' +
      '<button type="button" class="boton boton-primario aviso-boton" id="aviso-entendido">Entendido</button>' +
    '</div>';

  document.body.appendChild(fondo);
  document.body.classList.add('aviso-abierto');

  // El aviso solo se cierra con el botón "Entendido"
  const botonEntendido = document.getElementById('aviso-entendido');
  botonEntendido.addEventListener('click', cerrarAviso);

  // Teclado: el Tabulador no deja salir de la ventana
  fondo.addEventListener('keydown', function (evento) {
    if (evento.key === 'Tab') {
      evento.preventDefault();
      botonEntendido.focus();
    }
  });

  // Foco en el botón
  botonEntendido.focus();
}

// Al cargar cualquier página
if (!avisoYaVisto()) {
  mostrarAviso();
}


/* =====================================================================
   28. AVISOS DE LAS SOLICITUDES (PANEL DEL INQUILINO)
   ===================================================================== */

// Caja donde se ponen los avisos (solo existe en el panel del inquilino)
const cajaAvisosSolicitudes = document.getElementById('avisos-solicitudes');

// Nombre con el que se guarda en el navegador que un aviso ya se ha cerrado
function claveAvisoCerrado(idUsuario, idSolicitud) {
  return 'alquitech-aviso-solicitud-' + idUsuario + '-' + idSolicitud;
}

// Devuelve true si la persona ya pulsó "Entendido" en ese aviso
function avisoSolicitudCerrado(clave) {
  try {
    return localStorage.getItem(clave) === 'si';
  } catch (error) {
    return false;
  }
}

// Guarda que el aviso se ha cerrado para que no vuelva a salir
function guardarAvisoSolicitudCerrado(clave) {
  try {
    localStorage.setItem(clave, 'si');
  } catch (error) {
    // Si el navegador no deja guardar, el aviso volverá a salir al recargar
  }
}

// Crea el aviso de una solicitud según su estado
function crearAvisoSolicitud(solicitud, usuario) {
  const titulo = '«' + solicitud.inmueble_titulo + '»';

  const aviso = document.createElement('div');
  aviso.className = 'aviso-solicitud aviso-solicitud-info';

  const texto = document.createElement('p');
  aviso.appendChild(texto);

  // Pendiente: sale siempre, sin "Entendido", hasta que el propietario responda
  if (solicitud.estado === 'pendiente') {
    texto.textContent = 'Tu solicitud para ' + titulo + ' se ha enviado y el propietario ya la ha recibido. Te avisaremos aquí cuando la responda.';
    return aviso;
  }

  if (solicitud.estado === 'aceptada') {
    texto.textContent = '¡Buenas noticias! Han aceptado tu solicitud para ' + titulo + '. El propietario se pondrá en contacto contigo para firmar el contrato.';
  } else {
    aviso.className = 'aviso-solicitud aviso-solicitud-rechazada';
    texto.textContent = 'El propietario ha rechazado tu solicitud para ' + titulo + '. Puedes buscar otros pisos en el catálogo.';
  }

  // Aceptada o rechazada: "Entendido" la cierra para siempre
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'boton-entendido';
  boton.textContent = 'Entendido';
  boton.addEventListener('click', function () {
    guardarAvisoSolicitudCerrado(claveAvisoCerrado(usuario.id_usuario, solicitud.id_solicitud));
    aviso.remove();
  });
  aviso.appendChild(boton);

  return aviso;
}

// Pide las solicitudes a la API y pone un aviso por cada una del inquilino
async function cargarAvisosSolicitudes() {
  const usuario = usuarioConectado();
  if (usuario === null || usuario.id_rol !== 2) {
    return;
  }

  // Sin filtro, la API devuelve todas: nos quedamos con las de este inquilino
  const respuesta = await pedirApi('/api/solicitudes');
  if (!respuesta.ok || !Array.isArray(respuesta.datos)) {
    return;
  }

  for (let i = 0; i < respuesta.datos.length; i++) {
    const solicitud = respuesta.datos[i];

    if (solicitud.id_inquilino !== usuario.id_usuario) {
      continue;
    }

    // Si ya pulsó "Entendido" en este aviso, no se vuelve a enseñar
    if (solicitud.estado !== 'pendiente' && avisoSolicitudCerrado(claveAvisoCerrado(usuario.id_usuario, solicitud.id_solicitud))) {
      continue;
    }

    cajaAvisosSolicitudes.appendChild(crearAvisoSolicitud(solicitud, usuario));
  }
}

// Solo en el panel del inquilino
if (cajaAvisosSolicitudes) {
  cargarAvisosSolicitudes();
}
