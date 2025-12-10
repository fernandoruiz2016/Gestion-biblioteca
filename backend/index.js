const express = require("express");
const cors = require("cors");
require("dotenv").config({quiet:true});

const crearTablas = require("./database/crearTablas");

const librosApi = require("./apis/libros");
const usuariosApi = require("./apis/usuarios");
const reservasApi = require("./apis/reservas");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/libros", librosApi);
app.use("/usuarios", usuariosApi);
app.use("/reservas", reservasApi);

const port = process.env.SERVER_PORT;

app.listen(port, () => {
  crearTablas();
  console.log(`Servidor escuchando en el puerto ${port}`);
});
