const mongoose = require('mongoose');

const consoleSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre de la consola es requerido'],
    trim: true
  },
  fabricante: {
    type: String,
    required: [true, 'El fabricante es requerido'],
    trim: true
  },
  añoLanzamiento: {
    type: Number,
    required: [true, 'El año de lanzamiento es requerido'],
    min: [1970, 'El año debe ser mayor a 1970'],
    max: [new Date().getFullYear() + 2, 'El año no puede ser mayor al año actual + 2']
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Query middleware para excluir consolas eliminadas por defecto
consoleSchema.pre(/^find/, function(next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

module.exports = mongoose.model('Console', consoleSchema);
