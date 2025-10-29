const mongoose = require('mongoose');

const contactoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  telefono: { type: String, required: false },
  correo: { type: String, required: false },
  foto: { type: String } // guardaremos dataURL/base64 o URL
}, { timestamps: true });

module.exports = mongoose.model('Contacto', contactoSchema);
