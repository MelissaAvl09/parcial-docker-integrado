const express = require('express');
const { Pool } = require('pg');
const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de PostgreSQL
const pool = new Pool({
  user: process.env.POSTGRES_USER || 'admin',
  host: process.env.DB_HOST || 'db',
  database: process.env.POSTGRES_DB || 'parcial_db',
  password: process.env.POSTGRES_PASSWORD || '12345',
  port: process.env.POSTGRES_PORT || 5432,
});

app.use(express.json());

// Endpoint raíz
app.get('/', (req, res) => {
  res.json({
    estudiante: 'Melissa Aymee Alvarado Polanco',
    codigo: 'AP22-I04-001',
    expediente: '25662',
    asignatura: 'Implantación de Sistemas',
    proyecto: 'Parcial Docker Integrado'
  });
});

// Endpoint de salud
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Endpoint de conexión a BD
app.get('/db-status', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      status: 'Conexión exitosa',
      database: 'parcial_db',
      timestamp: result.rows[0].now
    });
  } catch (error) {
    res.status(500).json({
      status: 'Error de conexión',
      error: error.message
    });
  }
});

// Endpoint para obtener estudiantes
app.get('/estudiantes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM estudiantes ORDER BY id');
    res.json({
      total: result.rowCount,
      estudiantes: result.rows
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al consultar estudiantes',
      detalle: error.message
    });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📊 Base de datos: ${process.env.DB_HOST || 'db'}`);
});

