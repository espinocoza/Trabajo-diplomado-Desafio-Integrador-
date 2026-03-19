const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

// Generar JWT
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// Registrar nuevo usuario
exports.register = catchAsync(async (req, res, next) => {
  const { nombre, email, password, role } = req.body;

  // Validar datos requeridos
  if (!nombre || !email || !password) {
    return next(new AppError('Por favor proporciona nombre, email y contraseña', 400));
  }

  // Prevenir que usuarios se registren como admin (solo para seguridad básica)
  const userRole = role === 'admin' ? 'user' : role;

  // Crear usuario
  const newUser = await User.create({
    nombre,
    email,
    password,
    role: userRole
  });

  // Generar token
  const token = signToken(newUser._id);

  res.status(201).json({
    status: 'success',
    message: 'Usuario registrado exitosamente',
    token,
    data: {
      user: newUser
    }
  });
});

// Login
exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // Validar que email y password existan
  if (!email || !password) {
    return next(new AppError('Por favor proporciona email y contraseña', 400));
  }

  // Buscar usuario y seleccionar password
  const user = await User.findOne({ email }).select('+password');

  // Verificar usuario y contraseña
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Email o contraseña incorrectos', 401));
  }

  // Generar token
  const token = signToken(user._id);

  res.status(200).json({
    status: 'success',
    message: 'Login exitoso',
    token,
    data: {
      user: {
        id: user._id,
        nombre: user.nombre,
        email: user.email,
        role: user.role
      }
    }
  });
});
