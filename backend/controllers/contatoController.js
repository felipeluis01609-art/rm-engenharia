exports.receberContato = (req, res) => {
    const { nome, telefone, area, mensagem } = req.body;

    // Validação básica no servidor
    if (!nome || !telefone || !area) {
        return res.status(400).json({ 
            status: 'erro', 
            mensagem: 'Nome, telefone e área são obrigatórios.' 
        });
    }

    const novoContato = {
        data: new Date().toLocaleString('pt-BR'),
        nome: nome.trim(),
        telefone: telefone.trim(),
        area,
        mensagem: mensagem ? mensagem.trim() : 'Sem observações'
    };

    console.log('--- Novo Contato Validado ---');
    console.log(novoContato);

    // ==========================================================
    // FUTURO BANCO DE DADOS:
    // Aqui chamaremos: await db.salvarContato(novoContato);
    // ==========================================================

    return res.status(200).json({ 
        status: 'ok', 
        mensagem: 'Contato registrado com sucesso!',
        dados: novoContato
    });
};
