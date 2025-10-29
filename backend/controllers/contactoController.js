// backend/controllers/contactoController.js
const Contacto = require('../models/contactoModel');


exports.obtenerContactos = async (req, res) => {
  try {
    const contactos = await Contacto.find().sort({ createdAt: -1 });
    res.json(contactos);
  } catch (error) {
    console.error('Error obtenerContactos:', error);
    res.status(500).json({ mensaje: error.message });
  }
};

exports.crearContacto = async (req, res) => {
  try {
    console.log('📩 Body recibido:', req.body); // temporal para debug
    const { nombre, telefono, correo, foto } = req.body;
    if (!nombre) return res.status(400).json({ mensaje: 'El nombre es requerido' });

    const nuevo = new Contacto({ nombre, telefono, correo, foto });
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    console.error('Error crearContacto:', error);
    res.status(500).json({ mensaje: error.message });
  }
};

exports.editarContacto = async (req, res) => {
  try {
    const { nombre, telefono, correo, foto } = req.body;
    const contactoActualizado = await Contacto.findByIdAndUpdate(
      req.params.id,
      { nombre, telefono, correo, foto },
      { new: true }
    );
    if (!contactoActualizado) {
      return res.status(404).json({ mensaje: 'Contacto no encontrado' });
    }
    res.json(contactoActualizado);
  } catch (error) {
    console.error('Error editarContacto:', error);
    res.status(500).json({ mensaje: error.message });
  }
};


exports.eliminarContacto = async (req, res) => {
  try {
    await Contacto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Contacto eliminado' });
  } catch (error) {
    console.error('Error eliminarContacto:', error);
    res.status(500).json({ mensaje: error.message });
  }
};
