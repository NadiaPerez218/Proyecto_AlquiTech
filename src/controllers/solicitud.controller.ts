import { Request, Response } from 'express';
import pool from '../config/db';

export const getSolicitudes = async (req: Request, res: Response) => {
    try {
        const { propietario } = req.query;
        let query = `
            SELECT s.*, inm.titulo AS inmueble_titulo, inm.precio AS inmueble_precio,
                   u.nombre AS inquilino_nombre, u.apellidos AS inquilino_apellidos, u.email AS inquilino_email
            FROM solicitudes_alquiler s
            INNER JOIN inmuebles inm ON s.id_inmueble = inm.id_inmueble
            LEFT JOIN usuarios u ON s.id_inquilino = u.id_usuario
        `;
        const params: any[] = [];

        if (propietario) {
            query += ' WHERE inm.id_propietario = ?';
            params.push(propietario);
        }

        query += ' ORDER BY s.creado_en DESC';

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ message: 'Error al obtener solicitudes', error: error.message });
    }
};

export const crearSolicitud = async (req: Request, res: Response) => {
    try {
        const { id_inmueble, id_inquilino, fecha_entrada, duracion_meses, personas, ingresos, mensaje } = req.body;

        const [result]: any = await pool.query(
            `INSERT INTO solicitudes_alquiler (id_inmueble, id_inquilino, fecha_entrada, duracion_meses, personas, ingresos, mensaje, estado)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'pendiente')`,
            [id_inmueble, id_inquilino, fecha_entrada, duracion_meses, personas, ingresos, mensaje || '']
        );

        res.status(201).json({
            message: 'Solicitud enviada exitosamente',
            id: result.insertId
        });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al crear solicitud', error: error.message });
    }
};

export const actualizarSolicitud = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { estado } = req.body;

        const [result]: any = await pool.query(
            'UPDATE solicitudes_alquiler SET estado = ? WHERE id_solicitud = ?',
            [estado, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Solicitud no encontrada' });
        }

        res.json({ message: 'Estado de solicitud actualizado exitosamente' });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al actualizar solicitud', error: error.message });
    }
};
