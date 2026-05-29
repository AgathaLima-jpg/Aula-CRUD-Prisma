require('dotenv').config();
const express = require("express");
const cors = require("cors");

const usuarioRoute = require("./src/routes/usuario.route.js");
const alunosRoute = require("./src/routes/alunos.route.js");
const escolaRoute = require("./src/routes/escola.route.js");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/usuario", usuarioRoute);
app.use("/alunos", alunosRoute);
app.use("/escola", escolaRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Servidor rodando http://localhost:${PORT}`);
});