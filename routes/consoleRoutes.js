const express = require('express');
const consoleController = require('../controllers/consoleController');
const { protect, restrictTo } = require('../middlewares/auth');

const router = express.Router();

// Rutas públicas
router.get('/', consoleController.getAllConsoles);
router.get('/:id', consoleController.getConsoleById);

// Rutas protegidas (solo admin)
router.use(protect, restrictTo('admin'));

router.post('/', consoleController.createConsole);
router.put('/:id', consoleController.updateConsole);
router.delete('/:id', consoleController.deleteConsole);

module.exports = router;
