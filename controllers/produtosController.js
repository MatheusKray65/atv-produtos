//produtos controller.js
const produtos = require ('../models/produtos')

//controlador para obter TODOS dados dos produtos
exports.getAllProdutos = (req, res) => {
    produtos.getAllProdutos((err, produtos) => {
        if (err) {
            res.status(500).send('Erro ao obter produtos');
        } else {
            res.json(produtos);
        }
    })
}


//controlador para obter UM produto por ID
exports.getProdutoById = (req, res) => {
    produtos.getProdutoById(req.params.id, (err, produto) => {
        if(err){
            res.status(500).send('Erro ao obter produto');
        }else if(produto) {
            res.json(produto);
        } else {
            res.status(404).send('Produto não encontrado');
        }
    })
}


//controlador para criar um novo produto
exports.createProduto = (req, res) => {
    produtos.createProduto(req.body, (err, result) => {
        if (err) {
            res.status(500).send('Erro ao criar produto');
        } else {
            res.status(201).json(result);
        }
    })
}


//controlador para atualizar um produto existente
exports.updateProduto = (req, res) => {
    produtos.updateProduto(req.params.id, req.body, (err, result) => {
        if (err) {
            res.status(500).send(err)
        } else if (result.changes) {
            res.status(200).json(result);
        } else {
            res.status(404).send('Produto não encontrado');
        }
    })
}

//controlador para deletar um produto por ID
exports.deleteProduto = (req, res) => {
    produtos.deleteProduto(req.params.id, (err, result) => {
        if (err) {
            res.status(500).send('Erro ao deletar produto');
        } else if (result.changes) {
            res.status(200).json({ message: 'Produto deletado com sucesso'});
        } else {
            res.status(404).send('Produto não encontrado');
        }
    })
}
