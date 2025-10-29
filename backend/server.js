// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const contactoRoutes = require('./routes/contactoRoutes');

dotenv.config();
connectDB();

const app = express();

// CORS: permitir frontend en http://localhost:3000
app.use(cors({ origin: 'http://localhost:3000' }));

app.use(express.json({ limit: '10mb' })); // aumentar límite para base64

// servir uploads si existieran (no obligatorio aquí)
// app.use('/uploads', express.static('uploads'));

app.use('/api', contactoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
