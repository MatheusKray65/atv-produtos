const sqlite3 = require('sqlite3').verbose();

/// Cria uma nova instância do banco de dados SQLite, especificando o arquivo "database.db" como o local do banco de dados.
const db = new sqlite3.Database('./database.db', sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
    if (err) {
        return console.error('Erro ao conectar ao banco de dados:', err.message);
    }
    console.log('Conectado ao banco de dados SQLite.');
});
