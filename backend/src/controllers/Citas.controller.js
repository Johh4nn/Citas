import Cita from '../models/Citas.js';

export const getAll = async (req, res) => {
    try {
        const citas = await Cita.find();
        res.json(citas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener citas.' });
    }
};

export const create = async (req, res) => {
    try {
        const cita = new Cita(req.body);
        await cita.save();
        res.status(201).json(cita);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear cita.' });
    }
};

export const update = async (req, res) => {
    try {
        const cita = await Cita.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!cita) return res.status(404).json({ message: 'Cita no encontrada.' });
        res.json(cita);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar cita.' });
    }
};

export const remove = async (req, res) => {
    try {
        const cita = await Cita.findByIdAndDelete(req.params.id);
        if (!cita) return res.status(404).json({ message: 'Cita no encontrada.' });
        res.json({ message: 'Cita eliminada.' });
    } catch (error) {
        res.status(400).json({ message: 'Error al eliminar cita.' });
    }
};
