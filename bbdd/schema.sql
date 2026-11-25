-- ==========================
-- BASE DE DATOS ALQUITECH 
-- ==========================

CREATE DATABASE IF NOT EXISTS alquitech
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE alquitech;

-- 1. TABLA DE ROLES
CREATE TABLE IF NOT EXISTS roles (
    id_rol INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(255)
);

-- Insertar roles base del sistema
INSERT INTO roles (nombre_rol, descripcion) 
VALUES ('propietario', 'Usuario propietario de inmuebles'),
       ('inquilino', 'Usuario buscador/inquilino'),
       ('admin', 'Administrador de la plataforma')
ON DUPLICATE KEY UPDATE nombre_rol=VALUES(nombre_rol);

-- 2. TABLA DE USUARIOS
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    dni VARCHAR(20) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    id_rol INT NOT NULL,
    foto_perfil VARCHAR(255) DEFAULT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario_rol FOREIGN KEY (id_rol) REFERENCES roles(id_rol) ON DELETE RESTRICT
);

-- 3. TABLA DE INMUEBLES
CREATE TABLE IF NOT EXISTS inmuebles (
    id_inmueble INT AUTO_INCREMENT PRIMARY KEY,
    id_propietario INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    direccion VARCHAR(255) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    fianza DECIMAL(10, 2) NOT NULL,
    habitaciones INT NOT NULL,
    banos INT NOT NULL,
    superficie INT NOT NULL,
    descripcion TEXT NOT NULL,
    imagen VARCHAR(255) NOT NULL,
    texto_imagen VARCHAR(255),
    disponibilidad VARCHAR(50) DEFAULT 'Inmediata',
    estado ENUM('disponible', 'alquilado', 'mantenimiento') DEFAULT 'disponible',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_inmueble_propietario FOREIGN KEY (id_propietario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- 4. TABLA DE CARACTERÍSTICAS / CASILLAS DE INMUEBLE
-- Guarda las casillas marcadas: 'amueblado', 'ascensor', 'calefaccion', 'aire', 'transporte', 'terraza'
CREATE TABLE IF NOT EXISTS inmueble_caracteristicas (
    id_caracteristica INT AUTO_INCREMENT PRIMARY KEY,
    id_inmueble INT NOT NULL,
    clave_casilla VARCHAR(50) NOT NULL,
    nombre_etiqueta VARCHAR(100) NOT NULL,
    CONSTRAINT fk_caracteristica_inmueble FOREIGN KEY (id_inmueble) REFERENCES inmuebles(id_inmueble) ON DELETE CASCADE
);

-- 5. TABLA DE SOLICITUDES DE ALQUILER Y SCORING
CREATE TABLE IF NOT EXISTS solicitudes_alquiler (
    id_solicitud INT AUTO_INCREMENT PRIMARY KEY,
    id_inmueble INT NOT NULL,
    id_inquilino INT NOT NULL,
    fecha_entrada DATE NOT NULL,
    duracion_meses INT NOT NULL,
    personas INT NOT NULL,
    ingresos DECIMAL(10, 2) NOT NULL,
    mensaje TEXT NOT NULL,
    estado ENUM('pendiente', 'aceptada', 'rechazada') DEFAULT 'pendiente',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_solicitud_inmueble FOREIGN KEY (id_inmueble) REFERENCES inmuebles(id_inmueble) ON DELETE CASCADE,
    CONSTRAINT fk_solicitud_inquilino FOREIGN KEY (id_inquilino) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- 6. TABLA DE CONTRATOS
CREATE TABLE IF NOT EXISTS contratos (
    id_contrato INT AUTO_INCREMENT PRIMARY KEY,
    id_inmueble INT NOT NULL,
    id_inquilino INT NOT NULL,
    id_propietario INT NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    duracion_meses INT NOT NULL,
    cuota_mensual DECIMAL(10, 2) NOT NULL,
    fianza DECIMAL(10, 2) NOT NULL,
    estado ENUM('Activo', 'Finalizado', 'Cancelado') DEFAULT 'Activo',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_contrato_inmueble FOREIGN KEY (id_inmueble) REFERENCES inmuebles(id_inmueble) ON DELETE CASCADE,
    CONSTRAINT fk_contrato_inquilino FOREIGN KEY (id_inquilino) REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_contrato_propietario FOREIGN KEY (id_propietario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- 7. TABLA DE DOCUMENTOS DE CONTRATO
CREATE TABLE IF NOT EXISTS documentos_contrato (
    id_documento INT AUTO_INCREMENT PRIMARY KEY,
    id_contrato INT NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    ruta_archivo VARCHAR(255) NOT NULL,
    fecha_subida DATE NOT NULL,
    CONSTRAINT fk_documento_contrato FOREIGN KEY (id_contrato) REFERENCES contratos(id_contrato) ON DELETE CASCADE
);

-- 8. TABLA DE PAGOS DE ALQUILER
CREATE TABLE IF NOT EXISTS pagos (
    id_pago INT AUTO_INCREMENT PRIMARY KEY,
    id_contrato INT NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    fecha_pago DATE,
    metodo_pago VARCHAR(50),
    archivo_justificante VARCHAR(255),
    estado_pago ENUM('pendiente', 'pagado') DEFAULT 'pendiente',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pago_contrato FOREIGN KEY (id_contrato) REFERENCES contratos(id_contrato) ON DELETE CASCADE
);

-- 9. TABLA DE INCIDENCIAS
CREATE TABLE IF NOT EXISTS incidencias (
    id_incidencia INT AUTO_INCREMENT PRIMARY KEY,
    referencia VARCHAR(20) NOT NULL UNIQUE,
    id_inmueble INT NOT NULL,
    id_inquilino INT NOT NULL,
    id_propietario INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    prioridad ENUM('Baja', 'Media', 'Alta') NOT NULL,
    estado ENUM('Abierta', 'En curso', 'Resuelta') DEFAULT 'Abierta',
    descripcion TEXT NOT NULL,
    foto VARCHAR(255),
    fecha_creacion DATE NOT NULL,
    CONSTRAINT fk_incidencia_inmueble FOREIGN KEY (id_inmueble) REFERENCES inmuebles(id_inmueble) ON DELETE CASCADE,
    CONSTRAINT fk_incidencia_inquilino FOREIGN KEY (id_inquilino) REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_incidencia_propietario FOREIGN KEY (id_propietario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- 10. TABLA DE SEGUIMIENTO DE INCIDENCIAS
CREATE TABLE IF NOT EXISTS incidencia_seguimiento (
    id_seguimiento INT AUTO_INCREMENT PRIMARY KEY,
    id_incidencia INT NOT NULL,
    autor VARCHAR(100) NOT NULL,
    texto TEXT NOT NULL,
    fecha VARCHAR(20) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_seguimiento_incidencia FOREIGN KEY (id_incidencia) REFERENCES incidencias(id_incidencia) ON DELETE CASCADE
);

-- 11. TABLA DE MENSAJES DE CHAT
CREATE TABLE IF NOT EXISTS mensajes (
    id_mensaje INT AUTO_INCREMENT PRIMARY KEY,
    id_emisor INT NOT NULL,
    id_receptor INT NOT NULL,
    texto TEXT NOT NULL,
    fecha_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mensaje_emisor FOREIGN KEY (id_emisor) REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_mensaje_receptor FOREIGN KEY (id_receptor) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- 12. TABLA DE FORMULARIO DE CONTACTO
CREATE TABLE IF NOT EXISTS contactos (
    id_contacto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    asunto VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    acepto_privacidad BOOLEAN NOT NULL DEFAULT TRUE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================
-- DATOS DE PRUEBA
-- ============================

-- 1. USUARIOS (1 propietario y 1 inquilino)
INSERT INTO usuarios (nombre, apellidos, email, telefono, dni, password, id_rol, foto_perfil)
VALUES 
    (
        'Carlos',
        'Mendoza Ruiz',
        'propietario@alquitech.es',
        '+34 612 345 678',
        '12345678A',
        '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        (SELECT id_rol FROM roles WHERE nombre_rol = 'propietario'),
        'img/perfiles/propietario_carlos.jpg'
    ),
    (
        'Lucía',
        'Fernández Gómez',
        'inquilino@alquitech.es',
        '+34 698 765 432',
        '87654321B',
        '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        (SELECT id_rol FROM roles WHERE nombre_rol = 'inquilino'),
        'img/perfiles/inquilino_lucia.jpg'
    );

-- Variables de apoyo para enlazar IDs generados automáticamente
SET @id_prop := (SELECT id_usuario FROM usuarios WHERE email = 'propietario@alquitech.es');
SET @id_inq  := (SELECT id_usuario FROM usuarios WHERE email = 'inquilino@alquitech.es');

-- 2. INMUEBLES (4 pisos del propietario)
INSERT INTO inmuebles (
    id_propietario, titulo, ciudad, direccion, precio, fianza,
    habitaciones, banos, superficie, descripcion, imagen, texto_imagen,
    disponibilidad, estado
)
VALUES
    (
        @id_prop,
        'Ático luminoso con terraza en Salamanca',
        'Madrid',
        'Calle de Velázquez, 84, 5º B',
        1650.00,
        1650.00,
        2,
        2,
        85,
        'Ático exterior recién reformado con terraza privada de 15 m², mucha luz natural y excelente comunicación con metro y autobuses.',
        'img/inmuebles/piso_salamanca.jpg',
        'Salón luminoso con salida a terraza en el barrio de Salamanca',
        'Inmediata',
        'disponible'
    ),
    (
        @id_prop,
        'Piso moderno reformado en Eixample',
        'Barcelona',
        'Carrer d''Enric Granados, 42, 3º 1ª',
        1450.00,
        1450.00,
        3,
        2,
        95,
        'Vivienda amplia en finca clásica con ascensor, suelo de parquet, aire acondicionado y calefacción por radiadores.',
        'img/inmuebles/piso_eixample.jpg',
        'Comedor moderno con detalles de finca clásica en Eixample',
        '01/12/2026',
        'disponible'
    ),
    (
        @id_prop,
        'Apartamento céntrico junto a Ruzafa',
        'Valencia',
        'Calle de Cuba, 19, 2º A',
        980.00,
        980.00,
        2,
        1,
        70,
        'Apartamento funcional y acogedor a pocos minutos de Ruzafa y del centro, ideal para teletrabajo o pareja.',
        'img/inmuebles/piso_ruzafa.jpg',
        'Apartamento céntrico amueblado cerca de Ruzafa en Valencia',
        'Inmediata',
        'alquilado'
    ),
    (
        @id_prop,
        'Vivienda exterior tranquila en Nervión',
        'Sevilla',
        'Avenida Eduardo Dato, 55, 4º C',
        890.00,
        890.00,
        2,
        1,
        78,
        'Piso exterior muy tranquilo con vistas despejadas, aire acondicionado y parada de metro a 3 minutos.',
        'img/inmuebles/piso_nervion.jpg',
        'Dormitorio luminoso y exterior en Nervión, Sevilla',
        '15/12/2026',
        'disponible'
    );

SET @piso_1 := (SELECT id_inmueble FROM inmuebles WHERE titulo = 'Ático luminoso con terraza en Salamanca' LIMIT 1);
SET @piso_2 := (SELECT id_inmueble FROM inmuebles WHERE titulo = 'Piso moderno reformado en Eixample' LIMIT 1);
SET @piso_3 := (SELECT id_inmueble FROM inmuebles WHERE titulo = 'Apartamento céntrico junto a Ruzafa' LIMIT 1);
SET @piso_4 := (SELECT id_inmueble FROM inmuebles WHERE titulo = 'Vivienda exterior tranquila en Nervión' LIMIT 1);

-- 3. CARACTERÍSTICAS DE LOS 4 PISOS
INSERT INTO inmueble_caracteristicas (id_inmueble, clave_casilla, nombre_etiqueta)
VALUES
    -- Piso 1 (Madrid)
    (@piso_1, 'amueblado', 'Amueblado'),
    (@piso_1, 'ascensor', 'Ascensor'),
    (@piso_1, 'calefaccion', 'Calefacción'),
    (@piso_1, 'aire', 'Aire acondicionado'),
    (@piso_1, 'transporte', 'Transporte cercano'),
    (@piso_1, 'terraza', 'Terraza'),
    -- Piso 2 (Barcelona)
    (@piso_2, 'ascensor', 'Ascensor'),
    (@piso_2, 'calefaccion', 'Calefacción'),
    (@piso_2, 'aire', 'Aire acondicionado'),
    (@piso_2, 'transporte', 'Transporte cercano'),
    -- Piso 3 (Valencia)
    (@piso_3, 'amueblado', 'Amueblado'),
    (@piso_3, 'ascensor', 'Ascensor'),
    (@piso_3, 'aire', 'Aire acondicionado'),
    (@piso_3, 'transporte', 'Transporte cercano'),
    -- Piso 4 (Sevilla)
    (@piso_4, 'amueblado', 'Amueblado'),
    (@piso_4, 'ascensor', 'Ascensor'),
    (@piso_4, 'aire', 'Aire acondicionado'),
    (@piso_4, 'transporte', 'Transporte cercano'),
    (@piso_4, 'terraza', 'Terraza');

-- 4. SOLICITUD, CONTRATO, PAGO E INCIDENCIA DE EJEMPLO (sobre el piso alquilado en Valencia)
INSERT INTO solicitudes_alquiler (
    id_inmueble, id_inquilino, fecha_entrada, duracion_meses,
    personas, ingresos, mensaje, estado
)
VALUES (
    @piso_3,
    @id_inq,
    '2026-11-01',
    12,
    1,
    2650.00,
    'Hola Carlos, me interesa mucho el apartamento de Ruzafa. Tengo contrato indefinido y referencias verificables.',
    'aceptada'
);

INSERT INTO contratos (
    id_inmueble, id_inquilino, id_propietario,
    fecha_inicio, fecha_fin, duracion_meses,
    cuota_mensual, fianza, estado
)
VALUES (
    @piso_3,
    @id_inq,
    @id_prop,
    '2026-11-01',
    '2027-10-31',
    12,
    980.00,
    980.00,
    'Activo'
);

SET @id_contrato_1 := LAST_INSERT_ID();

INSERT INTO documentos_contrato (id_contrato, nombre, ruta_archivo, fecha_subida)
VALUES (
    @id_contrato_1,
    'Contrato_Arrendamiento_Ruzafa_2026.pdf',
    'docs/contratos/contrato_ruzafa_2026.pdf',
    '2026-11-01'
);

INSERT INTO pagos (
    id_contrato, monto, fecha_pago, metodo_pago,
    archivo_justificante, estado_pago
)
VALUES
    (
        @id_contrato_1,
        980.00,
        '2026-11-01',
        'transferencia',
        'justificantes/pago_nov_2026.pdf',
        'pagado'
    ),
    (
        @id_contrato_1,
        980.00,
        NULL,
        'transferencia',
        NULL,
        'pendiente'
    );

INSERT INTO incidencias (
    referencia, id_inmueble, id_inquilino, id_propietario,
    titulo, categoria, prioridad, estado, descripcion, foto, fecha_creacion
)
VALUES (
    'INC-001',
    @piso_3,
    @id_inq,
    @id_prop,
    'Goteo leve en grifo de cocina',
    'Fontanería',
    'Media',
    'Abierta',
    'El grifo del fregadero gotea ligeramente al cerrar del todo.',
    'img/incidencias/grifo_cocina.jpg',
    '2026-11-10'
);

SET @id_inc_1 := LAST_INSERT_ID();

INSERT INTO incidencia_seguimiento (id_incidencia, autor, texto, fecha)
VALUES (
    @id_inc_1,
    'Lucía Fernández Gómez',
    'Se detecta un goteo continuo al cerrar el monomando de la cocina.',
    '10/11/2026'
);

INSERT INTO mensajes (id_emisor, id_receptor, texto)
VALUES
    (@id_inq, @id_prop, 'Hola Carlos, ya he subido el justificante del pago de noviembre.'),
    (@id_prop, @id_inq, '¡Perfecto Lucía! Gracias, ya lo he revisado.');

INSERT INTO contactos (nombre, email, asunto, mensaje, acepto_privacidad)
VALUES (
    'Lucía Fernández Gómez',
    'inquilino@alquitech.es',
    'Consulta sobre documentación',
    '¿Qué documentación adicional se recomienda adjuntar al perfil de inquilino?',
    TRUE
);