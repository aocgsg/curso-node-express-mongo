//Importamos o http nativo do node e deixamos a porta padrao 3000.;
import http from "http";
const PORT = 3000;

// Criamos um objeto para servir as rotas;
const rotas = {
    "/": "Curso de Express API",
    "/livros": "Entrei na rota livros",
    "/autores": "Entrei na rota autores"
};

// Criamos o servidor
const server = http.createServer((req, res) => {
    res.writeHead(200, {"Content-Type": "text/plain"});
    res.end(rotas[req.url]);
})

// O servidor começa a "escutar" na porta 3000;
server.listen(PORT, () => {
    console.log(`Servidor "escutando" no http://localhost:${PORT}`);
});

//CTRL + C fecha o servidor;

//Utilizamos a biblioteca nodemon, agora para iniciar o servidor usamos npm run dev