const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.get('/usuarios/novo', (req, res) => {
    try {
        res.status(200).json({ message: "Página criada!" });
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
});

app.post('/usuarios/novo', (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || nome.length < 3) {
            return res.status(400).json({ error: "Nome deve ter no mínimo 3 caracteres." });
        }

        if (!email || !email.includes('@')) {
            return res.status(400).json({ error: 'Email deve conter "@"' });
        }

        if (!senha || senha.length < 5) {
            return res.status(400).json({ error: 'Senha deve ter no mínimo 5 caracteres.' });
        }

        
        console.log(`Usuário criado: ${nome}, ${email}, ${senha}`);

        res.status(201).json({ message: 'Usuário criado com sucesso!' });

    } catch (error) {

        console.log(error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


   

