import { Request, Response } from 'express';
import pool from '../config/db';

export const getIncidencias = async (req: Request, res: Response) => {
    try {
        const { usuario } = req.query;
        let query = `
            SELECT i.*, inm.titulo AS inmueble_titulo, inm.direccion AS inmueble_direccion,
                   u.nombre AS inquilino_nombre, u.apellidos AS inquilino_apellidos
            FROM incidencias i
            LEFT JOIN inmuebles inm ON i.id_inmueble = inm.id_inmueble
            LEFT JOIN usuarios u ON i.id_inquilino = u.id_usuario
        `;
        const params: any[] = [];

        if (usuario) {
            query += ' WHERE i.id_inquilino = ? OR i.id_propietario = ?';
            params.push(usuario, usuario);
        }

        query += ' ORDER BY i.fecha_creacion DESC, i.id_incidencia DESC';

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ message: 'Error al obtener incidencias', error: error.message });
    }
};

export const crearIncidencia = async (req: Request, res: Response) => {
    try {
        let { referencia, id_inmueble, id_inquilino, id_propietario, titulo, categoria, prioridad, descripcion, foto, fecha_creacion } = req.body;

        // Si el frontend no envía inmueble/propietario, los buscamos en la tabla contratos del inquilino
        if ((!id_inmueble || !id_propietario) && id_inquilino) {
            const [contratos]: any = await pool.query(
                'SELECT id_inmueble, id_propietario FROM contratos WHERE id_inquilino = ? ORDER BY id_contrato DESC LIMIT 1',
                [id_inquilino]
            );
            if (contratos.length === 0) {
                return res.status(400).json({ message: 'No tienes ningún contrato activo para abrir una incidencia.' });
            }
            id_inmueble = id_inmueble || contratos[0].id_inmueble;
            id_propietario = id_propietario || contratos[0].id_propietario;
        }

        if (!referencia) {
            referencia = `INC-${Date.now().toString().slice(-6)}`;
        }
        if (!fecha_creacion) {
            fecha_creacion = new Date().toISOString().split('T')[0];
        }

        const [result]: any = await pool.query(
            `INSERT INTO incidencias (referencia, id_inmueble, id_inquilino, id_propietario, titulo, categoria, prioridad, estado, descripcion, foto, fecha_creacion)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'Abierta', ?, ?, ?)`,
            [referencia, id_inmueble, id_inquilino, id_propietario, titulo, categoria, prioridad || 'Media', descripcion, foto || null, fecha_creacion]
        );

        res.status(201).json({
            message: 'Incidencia creada exitosamente',
            id: result.insertId,
            referencia
        });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al crear incidencia', error: error.message });
    }
};

export const actualizarIncidencia = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { estado, prioridad, descripcion } = req.body;

        const [result]: any = await pool.query(
            `UPDATE incidencias
             SET estado = COALESCE(?, estado),
                 prioridad = COALESCE(?, prioridad),
                 descripcion = COALESCE(?, descripcion)
             WHERE id_incidencia = ?`,
            [estado ?? null, prioridad ?? null, descripcion ?? null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Incidencia no encontrada' });
        }

        res.json({ message: 'Incidencia actualizada exitosamente' });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al actualizar incidencia', error: error.message });
    }
};
