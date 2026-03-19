const express = require('express');
const gameController = require('../controllers/gameController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// Rutas públicas
router.get('/', gameController.getAllGames);
router.get('/:id', gameController.getGameById);

// Rutas protegidas (usuarios autenticados)
router.use(protect);

router.post('/', gameController.createGame);
router.put('/:id', gameController.updateGame);
router.delete('/:id', gameController.deleteGame);

module.exports = router;
