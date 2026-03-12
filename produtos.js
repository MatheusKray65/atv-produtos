const express = require('express'); 
const app = express(); 

app.use(express.json()); 

// Simulação de um banco de dados (em memória) de produtos
let Produtos = [ 
    { id: 1, name: 'mouse', preco: 500, estoque: 10, categoria: 'Periféricos', local: 'Prateleira 1' }, 
    { id: 2, name: 'Processador', preco: 1000, estoque: 5, categoria: 'Hardware', local: 'Prateleira 2' }, 
    { id: 3, name: 'Placa Mãe', preco: 800, estoque: 8, categoria: 'Hardware', local: 'Prateleira 2' },
    { id: 4, name: 'Cooler', preco: 200, estoque: 15, categoria: 'Hardware', local: 'Prateleira 2' },
    { id: 5, name: 'Teclado', preco: 150, estoque: 20, categoria: 'Periféricos', local: 'Prateleira 1' },
    { id: 6, name: 'Monitor', preco: 1200, estoque: 7, categoria: 'Periféricos', local: 'Prateleira 1' },
    { id: 7, name: 'Placa de Vídeo', preco: 2500, estoque: 3, categoria: 'Hardware', local: 'Prateleira 2' },
    { id: 8, name: 'Memória RAM', preco: 400, estoque: 12, categoria: 'Hardware', local: 'Prateleira 2' },
    { id: 9, name: 'SSD', preco: 600, estoque: 10, categoria: 'Hardware', local: 'Prateleira 2' },
    { id: 10, name: 'Fonte de Alimentação', preco: 300, estoque: 9, categoria: 'Hardware', local: 'Prateleira 2' }
 ]; 

 // Rota GET para buscar todos os produtos
app.get('/produtos', (req, res) => { 
    res.json(Produtos);  // Retorna os produtos em formato JSON 
 }); 

 // Rota GET para buscar um determinando produto por ID 
app.get('/produtos/:id', (req, res) => { 
// const { id } = req.params; // Extrai o índice da URL 
const Produto = Produtos.find(u => u.id === parseInt(req.params.id));// Busca o produto pelo ID 
if (!Produto) return res.status(404).send('produto não encontrado');  // Retorna 404 se o produto não existir 
     res.json(Produto);  // Retorna o produto encontrado em formato JSON
 })  

 // Rota POST para criar um novo usuário 
app.post('/produtos', (req, res) => { 
const newProduto = { id: Produtos.length + 1, name: req.body.name };  // Cria um novo produto 
 Produtos.push(newProduto);  // Adiciona o novo produto à lista 
 res.status(201).json(newProduto);  // Retorna o novo produto com o status 201 (Criado) 
 }); 
 // Rota PUT para atualizar um produto existente 

 app.put('/produtos/:id', (req, res) => { 
  const Produto = Produtos.find(u => u.id === parseInt(req.params.id));  // Busca o produto pelo ID 
  if (!Produto) return res.status(404).send('produto não encontrado');  // Retorna 404 se o produto não existir 
  Produto.name = req.body.name;  // Atualiza o nome do produto 
   res.json(Produto);})  // Retorna o produto atualizado  }); 
// Rota DELETE para remover um produto por ID 

app.delete('/produtos/:id', (req, res) => { 
   const produtoIndex = Produtos.findIndex(u => u.id === parseInt(req.params.id));  // Busca o produto pelo ID 
   if (produtoIndex === -1) return res.status(404).send('produto não encontrado');  // Retorna 404 se o produto não existir 
  const deletedProduto = Produtos.splice(produtoIndex, 1);  // Remove o produto da lista 
  res.json(deletedProduto[0]);  // Retorna o produto removido 
 });

// Inicia o servidor na porta 3000 
app.listen(3000, () => { 
  console.log('Servidor rodando em http://localhost:3000/produtos'); 
 });
 

