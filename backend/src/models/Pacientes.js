import mongoose from "mongoose";

const pacienteSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true, maxlength: 20 },
  apellido: { type: String, required: true, trim: true, maxlength: 20 },
  cedula: { type: String, required: true, unique: true, trim: true, maxlength: 20 },
  fecha_nacimiento: { type: Date, required: true },
  genero: { type: String, required: true, enum: ['masculino', 'femenino', 'otro'] },
  ciudad: { type: String, required: true, trim: true, maxlength: 20 },
  direccion: { type: String, required: true, trim: true, maxlength: 20 },
  telefono: { type: String, required: true, trim: true, maxlength: 15 },
  email: { type: String, required: true, unique: true, trim: true, maxlength: 50 }
}, { timestamps: true });

export default mongoose.model("Paciente", pacienteSchema);