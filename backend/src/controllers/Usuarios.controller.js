import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuarios.js'; 
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'secreto123'; 

// Función para firmar el token
const signToken = (user) => 
    jwt.sign(
        { id: user._id, nombre: user.nombre, email: user.email },
        JWT_SECRET,
        { expiresIn: '8h' }
    );

// Login
export const login = async (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
        return res.status(400).json({ message: 'Email y contraseña son requeridos.' });
    }
    try {
        const user = await Usuario.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Usuario o contraseña incorrectos.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Usuario o contraseña incorrectos.' });
        }
        const token = signToken(user);
        res.json({
            message: `Bienvenido - ${user.nombre}`,
            token,
            user: { id: user._id, nombre: user.nombre, email: user.email }
        });
    } catch (error) {
        console.error('Error en login:', error); // <-- Agrega este log
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};