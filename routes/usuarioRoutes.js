const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

// CRUD Routes
router.post('/usuarios', usuarioController.criarUsuario);           // CREATE
router.get('/usuarios', usuarioController.listarUsuarios);          // READ (lista com busca e paginação)
router.get('/usuarios/:id', usuarioController.buscarUsuarioPorId);  // READ (por ID)
router.put('/usuarios/:id', usuarioController.atualizarUsuario);    // UPDATE
router.delete('/usuarios/:id', usuarioController.excluirUsuario);   // DELETE

module.exports = router;
