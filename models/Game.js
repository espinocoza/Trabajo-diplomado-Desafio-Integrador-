const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título del juego es requerido'],
    trim: true
  },
  genero: {
    type: String,
    required: [true, 'El género es requerido'],
    trim: true
  },
  precioEstimado: {
    type: Number,
    required: [true, 'El precio estimado es requerido'],
    min: [0, 'El precio no puede ser negativo']
  },
  console: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Console',
    required: [true, 'La consola es requerida']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'El usuario creador es requerido']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Game', gameSchema);
