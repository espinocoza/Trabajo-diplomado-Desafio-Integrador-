require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database');

// Manejo de excepciones no capturadas
process.on('uncaughtException', (err) => {
  console.error('💥 UNCAUGHT EXCEPTION! Apagando...');
  console.error(err.name, err.message);
  process.exit(1);
});

// Conectar a la base de datos
connectDB();

// Configurar puerto
const PORT = process.env.PORT || 3000;

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📝 Modo: ${process.env.NODE_ENV || 'development'}`);
});

// Manejo de promesas rechazadas no capturadas
process.on('unhandledRejection', (err) => {
  console.error('💥 UNHANDLED REJECTION! Apagando...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
