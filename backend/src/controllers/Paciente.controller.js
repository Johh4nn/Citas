import Paciente from '../models/Pacientes.js';

export const getAll = async (req, res) => {
    try {
        const pacientes = await Paciente.find();
        res.json(pacientes);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener pacientes.' });
    }
};

export const create = async (req, res) => {
    try {
        const paciente = new Paciente(req.body);
        await paciente.save();
        res.status(201).json({
            message: 'Paciente creado correctamente.',
            paciente
        });
    } catch (error) {
        console.error('Error al crear paciente:', error);
        res.status(400).json({
            message: 'Error al crear paciente.',
            error: error.message
        });
    }
};

export const update = async (req, res) => {
    try {
        const paciente = await Paciente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!paciente) return res.status(404).json({ message: 'Paciente no encontrado.' });
        res.json(paciente);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar paciente.' });
    }
};

export const remove = async (req, res) => {
    try {
        const paciente = await Paciente.findByIdAndDelete(req.params.id);
        if (!paciente) return res.status(404).json({ message: 'Paciente no encontrado.' });
        res.json({ message: 'Paciente eliminado.' });
    } catch (error) {
        res.status(400).json({ message: 'Error al eliminar paciente.' });
    }
};

export const searchByCedula = async (req, res) => {
    try {
        const { cedula } = req.params;
        const paciente = await Paciente.findOne({ cedula });
        if (!paciente) return res.status(404).json({ message: 'Paciente no encontrado.' });
        res.json(paciente);
    } catch (error) {
        res.status(500).json({ message: 'Error al buscar paciente por cédula.' });
    }
};
