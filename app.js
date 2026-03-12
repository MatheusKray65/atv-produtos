//aap.js
const express = require('express');
const app = express();
const port = 3000;

//middWare analisa as requisiçoes
app.use(express.json());


///importando as rotas dos produtos
const produtosRoutes = require('./routes/produtosRoutes.js');

 //usando rotas dos produtos com prefixo /produtos
app.use('/produtos', produtosRoutes);

//iniciando o servidor na porta 3000
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}/produtos`);
});
