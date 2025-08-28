import { connectDB } from './config/db.js';
import Usuario from './models/Usuarios.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/citasdb';

const crearAdmin = async () => {
  try {
    await connectDB(MONGODB_URI); // <-- ¡Conecta a la base de datos!
    const existe = await Usuario.findOne({ email: 'admin@demo.com' });
    if (existe) {
      console.log('El usuario admin ya existe.');
      process.exit();
    }
    const admin = new Usuario({
      nombre: 'Admin',
      apellido: 'Principal',
      email: 'admin@demo.com',
      password: 'admin1234', // Se hashea automáticamente por el modelo
      role: 'admin'
    });
    await admin.save();
    console.log('Usuario admin creado correctamente.');
    process.exit();
  } catch (error) {
    console.error('Error al crear admin:', error);
    process.exit(1);
  }
};

crearAdmin();