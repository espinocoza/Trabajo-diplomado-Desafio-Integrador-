const Game = require('../models/Game');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

// Obtener todos los videojuegos con populate (público)
exports.getAllGames = catchAsync(async (req, res, next) => {
  const games = await Game.find()
    .populate('console', 'nombre fabricante añoLanzamiento')
    .populate('createdBy', 'nombre email');

  res.status(200).json({
    status: 'success',
    results: games.length,
    data: {
      games
    }
  });
});

// Obtener un videojuego por ID
exports.getGameById = catchAsync(async (req, res, next) => {
  const game = await Game.findById(req.params.id)
    .populate('console', 'nombre fabricante añoLanzamiento')
    .populate('createdBy', 'nombre email');

  if (!game) {
    return next(new AppError('No se encontró el videojuego con ese ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      game
    }
  });
});

// Crear nuevo videojuego (usuarios autenticados)
exports.createGame = catchAsync(async (req, res, next) => {
  const { titulo, genero, precioEstimado, console } = req.body;

  const newGame = await Game.create({
    titulo,
    genero,
    precioEstimado,
    console,
    createdBy: req.user._id
  });

  // Populate para mostrar datos completos
  await newGame.populate('console', 'nombre fabricante');
  await newGame.populate('createdBy', 'nombre email');

  res.status(201).json({
    status: 'success',
    message: 'Videojuego creado exitosamente',
    data: {
      game: newGame
    }
  });
});

// Actualizar videojuego (solo creador o admin)
exports.updateGame = catchAsync(async (req, res, next) => {
  const game = await Game.findById(req.params.id);

  if (!game) {
    return next(new AppError('No se encontró el videojuego con ese ID', 404));
  }

  // Verificar permisos: solo el creador o un admin puede editar
  if (game.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('No tienes permisos para editar este videojuego', 403));
  }

  const { titulo, genero, precioEstimado, console } = req.body;

  const updatedGame = await Game.findByIdAndUpdate(
    req.params.id,
    { titulo, genero, precioEstimado, console },
    {
      new: true,
      runValidators: true
    }
  )
    .populate('console', 'nombre fabricante')
    .populate('createdBy', 'nombre email');

  res.status(200).json({
    status: 'success',
    message: 'Videojuego actualizado exitosamente',
    data: {
      game: updatedGame
    }
  });
});

// Eliminar videojuego (solo creador o admin)
exports.deleteGame = catchAsync(async (req, res, next) => {
  const game = await Game.findById(req.params.id);

  if (!game) {
    return next(new AppError('No se encontró el videojuego con ese ID', 404));
  }

  // Verificar permisos: solo el creador o un admin puede eliminar
  if (game.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('No tienes permisos para eliminar este videojuego', 403));
  }

  await Game.findByIdAndDelete(req.params.id);

  res.status(200).json({
    status: 'success',
    message: 'Videojuego eliminado exitosamente',
    data: null
  });
});
