//produtosroutes.js
const express = require('express');
const router = express.Router();
const produtosController = require('../controllers/produtosController');

//rotas para obter TODOS os produtos
router.get('/', produtosController.getAllProdutos);

//rota para obter UM produto por ID
router.get('/:id', produtosController.getProdutoById);

//rota para criar um novo produto
router.post('/', produtosController.createProduto);

//rota para atualizar um produto existente
router.put('/:id', produtosController.updateProduto);

//rota para deletar um produto por ID
router.delete('/:id', produtosController.deleteProduto);

module.exports = router;