import mongoose  from "mongoose";

const especialidadSchema = new mongoose.Schema({
  codigo : {type: String, required: true, unique: true, trim: true, maxlength: 10 },
    nombre: { type: String, required: true, trim: true, maxlength: 100 },
  descripcion: { type: String, required: true, trim: true, maxlength: 500 },
}, { timestamps: true });

export default mongoose.model("Especialidad", especialidadSchema);
