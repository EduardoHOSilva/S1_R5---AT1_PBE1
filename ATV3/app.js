const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.get('/soma', (req, res) => {
    try {
        res.status(200).json({ message: "Página criada!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error.' });
    }
});

app.post('/soma', (req, res) =>{

    try {
        
        const { numeros } = req.body;
        
        numeros.forEach((value, index) => {
            if (isNaN(value)) {
                res.status(401).json({ message: "Preencha com NÚMEROS!" })
            }
        });
        
        const soma = numeros.reduce((juntador, atualValor)=>{

            return juntador + atualValor;

        });
        
        
        
        res.status(200).json({ message: `VALOR: ${soma}` });   
    
    
    } catch (error) {
    console.log("error");
    res.status(500).json(error);
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


