//produtos.js

const sqlite3 = require('sqlite3').verbose();
const dbPath = './infra/database.db';

//funcao para conexao com o banco de dados
function openDbConnection() {
    // open with CREATE flag so the file is created if it doesn't exist;
    // errors will still bubble up if something goes wrong
    let db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
        if(err) {
            console.error('Erro ao abrir o banco de dados', err.message);
        }
    });
    return db;
}

///funcao para buscar TODOS os produtos
function getAllProdutos (callback) {
    const db = openDbConnection();
    db.all("SELECT * FROM produtos", [], (err, rows) => {
        db.close();
    callback(err, rows);
    })
}

///funcao para buscar UM produto por ID
function getProdutoById (id, callback) {
    const db = openDbConnection();
    db.get("SELECT * FROM produtos WHERE id = ?" , [id], (err, row) => {
        db.close();
        callback(err, row);
    })
}

///funcao para criar um novo produto
function createProduto (produto, callback) {
    const { nome, preco, estoque, categoria, local } = produto;
    const db = openDbConnection();
    db.run("INSERT INTO produtos (nome, preco, estoque, categoria, local) VALUES (?, ?, ?, ?, ?)",
           [nome,  preco, estoque, categoria, local],
           function(err) { 
        db.close();
        callback(err, { id: this.lastID });
    })
}


//funcao para atualizar um produto existente
function updateProduto (id, produto, callback) {
    const { nome, descricao, preco, estoque } = produto;
    const db = openDbConnection();
    db.run("UPDATE produtos SET nome = ?, descricao = ?, preco = ?, estoque = ? WHERE id = ?", [nome, descricao, preco, estoque, id], function(err) {
        db.close();
        callback(err, { changes: this.changes });
    })
}

//funcao para deletar um produto por ID
function deleteProduto (id, callback) {
      const db = openDbConnection();
        db.run("DELETE FROM produtos WHERE id = ?", [id], function(err) {
            db.close();
            callback(err, { changes: this.changes });
        })
}

module.exports = {
    getAllProdutos,
    getProdutoById,
    createProduto,
    updateProduto,
    deleteProduto
}

