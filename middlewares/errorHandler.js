const AppError = require('../utils/AppError');

// Manejo de errores de MongoDB - CastError (ID inválido)
const handleCastErrorDB = (err) => {
  const message = `ID inválido: ${err.path} con valor ${err.value}`;
  return new AppError(message, 400);
};

// Manejo de errores de MongoDB - Duplicate key
const handleDuplicateFieldsDB = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  const message = `El ${field} '${value}' ya está en uso. Por favor usa otro valor`;
  return new AppError(message, 400);
};

// Manejo de errores de validación de Mongoose
const handleValidationErrorDB = (err) => {
  const errors = Object.values(err.errors).map(el => el.message);
  const message = `Datos inválidos: ${errors.join('. ')}`;
  return new AppError(message, 400);
};

// Manejo de errores de JWT
const handleJWTError = () => 
  new AppError('Token inválido. Por favor inicia sesión nuevamente', 401);

const handleJWTExpiredError = () => 
  new AppError('Tu sesión ha expirado. Por favor inicia sesión nuevamente', 401);

// Enviar error en desarrollo
const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack
  });
};

// Enviar error en producción
const sendErrorProd = (err, res) => {
  // Error operacional: enviar mensaje al cliente
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message
    });
  } 
  // Error de programación: no filtrar detalles al cliente
  else {
    console.error('ERROR 💥:', err);
    res.status(500).json({
      status: 'error',
      message: 'Algo salió mal'
    });
  }
};

// Middleware Global de Manejo de Errores
module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else {
    let error = { ...err };
    error.message = err.message;

    // Manejar errores específicos
    if (err.name === 'CastError') error = handleCastErrorDB(error);
    if (err.code === 11000) error = handleDuplicateFieldsDB(error);
    if (err.name === 'ValidationError') error = handleValidationErrorDB(error);
    if (err.name === 'JsonWebTokenError') error = handleJWTError();
    if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();

    sendErrorProd(error, res);
  }
};
