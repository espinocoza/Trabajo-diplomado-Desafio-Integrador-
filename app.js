const express = require('express');
const AppError = require('./utils/AppError');
const errorHandler = require('./middlewares/errorHandler');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const consoleRoutes = require('./routes/consoleRoutes');
const gameRoutes = require('./routes/gameRoutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de bienvenida con HTML
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Retro Sanctuary API</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .container {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          max-width: 800px;
          width: 100%;
          padding: 40px;
        }
        h1 { 
          color: #667eea; 
          text-align: center; 
          margin-bottom: 10px;
          font-size: 2.5em;
        }
        .subtitle {
          text-align: center;
          color: #666;
          margin-bottom: 30px;
          font-size: 1.1em;
        }
        .status {
          background: #10b981;
          color: white;
          padding: 15px;
          border-radius: 10px;
          text-align: center;
          margin-bottom: 30px;
          font-weight: bold;
        }
        .section {
          margin: 20px 0;
        }
        .section h2 {
          color: #333;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 2px solid #667eea;
        }
        .endpoint {
          background: #f3f4f6;
          padding: 12px 15px;
          margin: 8px 0;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: all 0.3s;
        }
        .endpoint:hover {
          background: #e5e7eb;
          transform: translateX(5px);
        }
        .method {
          font-weight: bold;
          margin-right: 10px;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.85em;
        }
        .get { background: #10b981; color: white; }
        .post { background: #3b82f6; color: white; }
        .put { background: #f59e0b; color: white; }
        .delete { background: #ef4444; color: white; }
        .path { 
          color: #667eea; 
          font-family: monospace;
          flex: 1;
        }
        .badge {
          background: #fbbf24;
          color: #78350f;
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 0.75em;
          margin-left: 10px;
        }
        .credentials {
          background: #fef3c7;
          border-left: 4px solid #fbbf24;
          padding: 15px;
          margin: 15px 0;
          border-radius: 5px;
        }
        .credentials h3 {
          color: #92400e;
          margin-bottom: 10px;
        }
        .cred-item {
          margin: 5px 0;
          font-family: monospace;
          color: #78350f;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
          color: #666;
        }
        a {
          color: #667eea;
          text-decoration: none;
        }
        a:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🎮 Retro Sanctuary API</h1>
        <p class="subtitle">API REST para coleccionistas de videojuegos retro</p>
        
        <div class="status">
          ✅ Servidor funcionando correctamente
        </div>

        <div class="credentials">
          <h3>🔑 Credenciales de Prueba</h3>
          <div class="cred-item"><strong>Admin:</strong> admin@ejemplo.com / admin123</div>
          <div class="cred-item"><strong>Usuario:</strong> juan@ejemplo.com / password123</div>
        </div>

        <div class="section">
          <h2>🔓 Endpoints Públicos</h2>
          <div class="endpoint">
            <span class="method post">POST</span>
            <span class="path">/api/auth/register</span>
          </div>
          <div class="endpoint">
            <span class="method post">POST</span>
            <span class="path">/api/auth/login</span>
          </div>
          <div class="endpoint">
            <span class="method get">GET</span>
            <span class="path">/api/consoles</span>
          </div>
          <div class="endpoint">
            <span class="method get">GET</span>
            <span class="path">/api/games</span>
            <span class="badge">populate()</span>
          </div>
        </div>

        <div class="section">
          <h2>🔒 Endpoints Protegidos (Admin)</h2>
          <div class="endpoint">
            <span class="method post">POST</span>
            <span class="path">/api/consoles</span>
          </div>
          <div class="endpoint">
            <span class="method put">PUT</span>
            <span class="path">/api/consoles/:id</span>
          </div>
          <div class="endpoint">
            <span class="method delete">DELETE</span>
            <span class="path">/api/consoles/:id</span>
            <span class="badge">Soft Delete</span>
          </div>
        </div>

        <div class="section">
          <h2>🎯 Endpoints Protegidos (Usuarios)</h2>
          <div class="endpoint">
            <span class="method post">POST</span>
            <span class="path">/api/games</span>
          </div>
          <div class="endpoint">
            <span class="method put">PUT</span>
            <span class="path">/api/games/:id</span>
            <span class="badge">Owner/Admin</span>
          </div>
          <div class="endpoint">
            <span class="method delete">DELETE</span>
            <span class="path">/api/games/:id</span>
            <span class="badge">Owner/Admin</span>
          </div>
        </div>

        <div class="footer">
          <p>📚 Usa <strong>Postman</strong> para probar la API</p>
          <p>Importa: <code>Retro_Sanctuary_API.postman_collection.json</code></p>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/consoles', consoleRoutes);
app.use('/api/games', gameRoutes);

// Manejo de rutas no encontradas
app.all('*', (req, res, next) => {
  next(new AppError(`No se encontró la ruta ${req.originalUrl} en este servidor`, 404));
});

// Middleware Global de Manejo de Errores
app.use(errorHandler);

module.exports = app;
