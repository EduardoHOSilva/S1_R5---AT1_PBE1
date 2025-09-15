const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.get('/alunos/notas', (req, res) => {
    try {
        res.status(200).json({ message: "Página criada!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error.' });
    }
});

app.post('/alunos/notas', (req, res) => {
    try {
        const { nome, notas } = req.body;

        
        if (!nome || !Array.isArray(notas) || notas.length === 0) {
            return res.status(400).json({ error: 'Nome e notas obrigatórios.' });
        }

        
        const notasValidas = notas.every(nota => typeof nota === 'number' && nota >= 0 && nota <= 10);
        if (!notasValidas) {
            return res.status(400).json({ error: 'Error!' });
        }

        // Média
        const soma = notas.reduce((total, nota) => total + nota, 0);
        const media = soma / notas.length;

        // Situação
        const situacao = media >= 6 ? 'APROVADO!' : 'REPROVADO!';

        // Resposta com nome, média e situação
        return res.status(200).json({
            nome,
            media: media.toFixed(2),
            situacao
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error!' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
