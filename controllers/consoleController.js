const Console = require('../models/Console');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

// Obtener todas las consolas (públic)
exports.getAllConsoles = catchAsync(async (req, res, next) => {
  const consoles = await Console.find();

  res.status(200).json({
    status: 'success',
    results: consoles.length,
    data: {
      consoles
    }
  });
});

// Obtener una consola por ID
exports.getConsoleById = catchAsync(async (req, res, next) => {
  const console = await Console.findById(req.params.id);

  if (!console) {
    return next(new AppError('No se encontró la consola con ese ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      console
    }
  });
});

// Crear nueva consola (solo admin)
exports.createConsole = catchAsync(async (req, res, next) => {
  const { nombre, fabricante, añoLanzamiento } = req.body;

  const newConsole = await Console.create({
    nombre,
    fabricante,
    añoLanzamiento
  });

  res.status(201).json({
    status: 'success',
    message: 'Consola creada exitosamente',
    data: {
      console: newConsole
    }
  });
});

// Actualizar consola (solo admin)
exports.updateConsole = catchAsync(async (req, res, next) => {
  const { nombre, fabricante, añoLanzamiento } = req.body;

  const console = await Console.findByIdAndUpdate(
    req.params.id,
    { nombre, fabricante, añoLanzamiento },
    {
      new: true,
      runValidators: true
    }
  );

  if (!console) {
    return next(new AppError('No se encontró la consola con ese ID', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Consola actualizada exitosamente',
    data: {
      console
    }
  });
});

// Soft delete de consola (solo admin)
exports.deleteConsole = catchAsync(async (req, res, next) => {
  const console = await Console.findByIdAndUpdate(
    req.params.id,
    { isDeleted: true },
    { new: true }
  );

  if (!console) {
    return next(new AppError('No se encontró la consola con ese ID', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Consola eliminada exitosamente (soft delete)',
    data: null
  });
});
