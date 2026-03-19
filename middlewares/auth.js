const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const User = require('../models/User');

// Middleware para proteger rutas (requiere autenticación)
exports.protect = catchAsync(async (req, res, next) => {
  let token;

  // 1. Obtener token del header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('No estás autenticado. Por favor inicia sesión', 401));
  }

  // 2. Verificar token
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return next(new AppError('Token inválido o expirado', 401));
  }

  // 3. Verificar si el usuario aún existe
  const user = await User.findById(decoded.id);
  if (!user) {
    return next(new AppError('El usuario ya no existe', 401));
  }

  // 4. Guardar usuario en request
  req.user = user;
  next();
});

// Middleware para restringir acceso por roles
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError('No tienes permisos para realizar esta acción', 403));
    }
    next();
  };
};
