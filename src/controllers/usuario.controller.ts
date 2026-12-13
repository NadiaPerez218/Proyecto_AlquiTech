import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import pool from '../config/db';

export const getUsuarios = async (req: Request, res: Response) => {
    try {
        const [rows] = await pool.query(
            'SELECT id_usuario, nombre, apellidos, email, telefono, dni, id_rol, foto_perfil, creado_en FROM usuarios'
        );
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ message: 'Error al obtener usuarios', error: error.message });
    }
};

export const crearUsuario = async (req: Request, res: Response) => {
    try {
        const { nombre, apellidos, email, telefono, dni, password, id_rol } = req.body;
        const passwordHash = await bcrypt.hash(password, 10);

        const [result] = await pool.query(
            'INSERT INTO usuarios (nombre, apellidos, email, telefono, dni, password, id_rol) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nombre, apellidos, email, telefono || null, dni, passwordHash, id_rol || 2]
        );
        res.status(201).json({
            message: 'Usuario creado exitosamente en MySQL',
            id: (result as any).insertId
        });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al crear usuario', error: error.message });
    }
};

export const loginUsuario = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Debes indicar email y contraseña' });
        }

        const [rows]: any = await pool.query(
            'SELECT id_usuario, nombre, apellidos, email, password, id_rol, foto_perfil FROM usuarios WHERE email = ? LIMIT 1',
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Credenciales incorrectas' });
        }

        const usuario = rows[0];
        // Compatibilidad con hashes $2y$ generados en PHP/Laravel (datos de prueba del SQL)
        const hashCompatible = usuario.password.replace(/^\$2y\$/, '$2a$');
        const passwordValida = await bcrypt.compare(password, hashCompatible);

        if (!passwordValida) {
            return res.status(401).json({ message: 'Credenciales incorrectas' });
        }

        const { password: _, ...usuarioSinPassword } = usuario;
        res.json({
            message: 'Inicio de sesión exitoso',
            usuario: usuarioSinPassword
        });
    } catch (error: any) {
        res.status(500).json({ message: 'Error en el servidor al iniciar sesión', error: error.message });
    }
};

export const actualizarUsuario = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { nombre, apellidos, email, telefono, dni, foto_perfil, password } = req.body;

        let passwordHash = null;
        if (password) {
            passwordHash = await bcrypt.hash(password, 10);
        }

        const [result]: any = await pool.query(
            `UPDATE usuarios
             SET nombre = COALESCE(?, nombre),
                 apellidos = COALESCE(?, apellidos),
                 email = COALESCE(?, email),
                 telefono = COALESCE(?, telefono),
                 dni = COALESCE(?, dni),
                 foto_perfil = COALESCE(?, foto_perfil),
                 password = COALESCE(?, password)
             WHERE id_usuario = ?`,
            [nombre ?? null, apellidos ?? null, email ?? null, telefono ?? null, dni ?? null, foto_perfil ?? null, passwordHash, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.json({ message: 'Perfil actualizado exitosamente' });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al actualizar usuario', error: error.message });
    }
};
