const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progress.controller');
const authMiddleware = require('../middleware/auth.middleware');

// Prueba temporal sin middleware
router.get('/', authMiddleware, progressController.getProgress);

// Ruta protegida
router.post('/step', authMiddleware, progressController.updateStep);

//Botón reset
router.post('/reset', authMiddleware, progressController.resetProgress);

module.exports = router;