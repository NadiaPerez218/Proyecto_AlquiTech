import { Request, Response } from 'express';
import pool from '../config/db';

export const getInmuebles = async (req: Request, res: Response) => {
    try {
        const [rows] = await pool.query('SELECT * FROM inmuebles');
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ message: 'Error al obtener inmuebles', error: error.message });
    }
};

export const crearInmueble = async (req: Request, res: Response) => {
    try {
        const { id_propietario, titulo, ciudad, direccion, precio, fianza, habitaciones, banos, superficie, descripcion, imagen } = req.body;
        const [result] = await pool.query(
            'INSERT INTO inmuebles (id_propietario, titulo, ciudad, direccion, precio, fianza, habitaciones, banos, superficie, descripcion, imagen) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [id_propietario, titulo, ciudad, direccion, precio, fianza, habitaciones, banos, superficie, descripcion, imagen]
        );
        res.status(201).json({ message: 'Inmueble creado exitosamente en MySQL', id: (result as any).insertId });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al crear inmueble', error: error.message });
    }
};

export const actualizarInmueble = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { titulo, ciudad, direccion, precio, fianza, habitaciones, banos, superficie, descripcion, imagen } = req.body;

        const [result]: any = await pool.query(
            `UPDATE inmuebles
             SET titulo = COALESCE(?, titulo),
                 ciudad = COALESCE(?, ciudad),
                 direccion = COALESCE(?, direccion),
                 precio = COALESCE(?, precio),
                 fianza = COALESCE(?, fianza),
                 habitaciones = COALESCE(?, habitaciones),
                 banos = COALESCE(?, banos),
                 superficie = COALESCE(?, superficie),
                 descripcion = COALESCE(?, descripcion),
                 imagen = COALESCE(?, imagen)
             WHERE id_inmueble = ?`,
            [titulo ?? null, ciudad ?? null, direccion ?? null, precio ?? null, fianza ?? null, habitaciones ?? null, banos ?? null, superficie ?? null, descripcion ?? null, imagen ?? null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Inmueble no encontrado' });
        }

        res.json({ message: 'Inmueble actualizado exitosamente' });
    } catch (error: any) {
        res.status(500).json({ message: 'Error al actualizar inmueble', error: error.message });
    }
};
