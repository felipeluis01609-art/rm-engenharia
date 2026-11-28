const express = require('express');
const router = express.Router();
const contatoController = require('../controllers/contatoController');

// Quando chegar um POST em /api/contato, chama o controller
router.post('/contato', contatoController.receberContato);

module.exports = router;
