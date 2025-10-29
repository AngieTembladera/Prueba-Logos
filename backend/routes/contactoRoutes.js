// backend/routes/contactoRoutes.js
const express = require('express');
const router = express.Router();
const {
  obtenerContactos,
  crearContacto,
  eliminarContacto
} = require('../controllers/contactoController');

router.get('/contactos', obtenerContactos);
router.post('/contactos', crearContacto);
router.delete('/contactos/:id', eliminarContacto);
router.put('/contactos/:id', require('../controllers/contactoController').editarContacto);

module.exports = router;
