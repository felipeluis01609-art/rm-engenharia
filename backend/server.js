const express = require('express');
const path = require('path');
const contatoRoutes = require('./routes/contatoRoutes');

const app = express();
const PORT = process.env.PORT || 3000; // Já preparado para hospedagem futura

app.use(express.json());

// Serve os arquivos do Frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Usa as rotas da API com o prefixo /api
app.use('/api', contatoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando! Acesse: http://localhost:${PORT}`);
});

