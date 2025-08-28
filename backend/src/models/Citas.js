import mongoose from "mongoose";

const citasSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true, trim: true, maxlength: 10 },
  descripcion: { type: String, required: true, trim: true, maxlength: 500 },
  id_paciente: { type: mongoose.Schema.Types.ObjectId, ref: "Paciente", required: true },
  id_especialidad: { type: mongoose.Schema.Types.ObjectId, ref: "Especialidad", required: true }
}, { timestamps: true });

export default mongoose.model("Cita", citasSchema);
