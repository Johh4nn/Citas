import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true, maxlength: 30 },
  apellido: { type: String, required: true, trim: true, maxlength: 30 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 80 },
  password: { type: String, required: true, minlength: 8 },
  role: { type: String, enum: ['admin', 'user'], default: 'user' }
}, { timestamps: true });

// --- Remueve la siguiente línea ---
// usuarioSchema.index({ email: 1 }, { unique: true });

usuarioSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

usuarioSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

export default mongoose.model('Usuario', usuarioSchema);