import Especialidad from '../models/Especialidades.js';

// Obtener todas las especialidades
export const getAll = async (req, res) => {
    try {
        const especialidades = await Especialidad.find();
        res.json(especialidades);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener especialidades.' });
    }
};

// Crear una especialidad
export const create = async (req, res) => {
    try {
        const especialidad = new Especialidad(req.body);
        await especialidad.save();
        res.status(201).json(especialidad);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear especialidad.' });
    }
};

// Actualizar una especialidad
export const update = async (req, res) => {
    try {
        const especialidad = await Especialidad.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!especialidad) return res.status(404).json({ message: 'Especialidad no encontrada.' });
        res.json(especialidad);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar especialidad.' });
    }
};

// Eliminar una especialidad
export const remove = async (req, res) => {
    try {
        const especialidad = await Especialidad.findByIdAndDelete(req.params.id);
        if (!especialidad) return res.status(404).json({ message: 'Especialidad no encontrada.' });
        res.json({ message: 'Especialidad eliminada.' });
    } catch (error) {
        res.status(400).json({ message: 'Error al eliminar especialidad.' });
    }
};