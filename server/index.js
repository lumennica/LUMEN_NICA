// LUMEN NICA - Backend Server
// La Luz de la Justicia Nicaragüense
// ================================

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Cargar variables de .env
dotenv.config();

// Crear aplicación Express
const app = express();
const PORT = process.env.APP_PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================================
// RUTAS BÁSICAS
// ================================

// Ruta de salud (Health Check)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'LUMEN NICA Server is running',
    app: process.env.APP_NAME,
    version: process.env.APP_VERSION,
    timestamp: new Date().toISOString()
  });
});

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to LUMEN NICA',
    tagline: 'La Luz de la Justicia Nicaragüense',
    status: 'initializing'
  });
});

// Ruta para documentación API
app.get('/api/docs', (req, res) => {
  res.json({
    name: 'LUMEN NICA API',
    version: process.env.APP_VERSION,
    description: 'Plataforma jurídica IA para Nicaragua',
    endpoints: {
      health: 'GET /api/health',
      root: 'GET /',
      docs: 'GET /api/docs'
    },
    env: {
      nodeEnv: process.env.NODE_ENV,
      port: PORT,
      appName: process.env.APP_NAME
    }
  });
});

// ================================
// MANEJO DE ERRORES
// ================================

// Ruta 404 (No encontrado)
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `La ruta ${req.originalUrl} no existe`,
    status: 404
  });
});

// ================================
// INICIAR SERVIDOR
// ================================

app.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════╗');
  console.log('║      LUMEN NICA - Backend Server       ║');
  console.log('║   La Luz de la Justicia Nicaragüense   ║');
  console.log('╚════════════════════════════════════════╝');
  console.log('');
  console.log(`✓ Servidor iniciado en puerto ${PORT}`);
  console.log(`✓ Ambiente: ${process.env.NODE_ENV}`);
  console.log(`✓ Versión: ${process.env.APP_VERSION}`);
  console.log('');
  console.log('Rutas disponibles:');
  console.log(`  http://localhost:${PORT}/`);
  console.log(`  http://localhost:${PORT}/api/health`);
  console.log(`  http://localhost:${PORT}/api/docs`);
  console.log('');
});

// Exportar app para testing
export default app;