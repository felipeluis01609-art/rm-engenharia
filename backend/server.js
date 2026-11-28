const express = require('express');
const path = require('path');
const contatoRoutes = require('./routes/contatoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/api', contatoRoutes);

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Servidor rodando! Acesse: http://localhost:${PORT}`);
    });
}

module.exports = app;
