import "dotenv/config";
import app from "./src/app.js";


const PORT = 3000;

// O servidor começa a "escutar" na porta 3000;
app.listen(PORT, () => {
    console.log(`Servidor "escutando" no http://localhost:${PORT}`);
});

//CTRL + C fecha o servidor;

//Utilizamos a biblioteca nodemon, agora para iniciar o servidor usamos npm run dev