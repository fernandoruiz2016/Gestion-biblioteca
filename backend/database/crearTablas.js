const db = require("./conexion");

const sql = `
CREATE TABLE IF NOT EXISTS Usuario (
    Id_Usuario SERIAL PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL,
    Apellido VARCHAR(50) NOT NULL,
    DNI char(8) NOT NULL,
    Telefono varchar(15) NOT NULL
);

CREATE TABLE IF NOT EXISTS Libro (
    Id_Libro SERIAL PRIMARY KEY,
    Autor VARCHAR(100) NOT NULL,
    Titulo VARCHAR(100) NOT NULL,
    Año INT NOT NULL,
    Edicion VARCHAR(20) NOT NULL,
    Estado VARCHAR(20) NOT NULL CHECK (Estado IN ('Disponible', 'Reservado')),
    Imagen TEXT
);

CREATE TABLE IF NOT EXISTS Reserva (
    Id_Reserva SERIAL PRIMARY KEY,
    Id_Usuario INTEGER NOT NULL REFERENCES Usuario(Id_Usuario) ON DELETE CASCADE,
    Id_Libro INTEGER NOT NULL REFERENCES Libro(Id_Libro) ON DELETE CASCADE,
    Fecha_Inicio DATE NOT NULL,
    Fecha_Fin DATE NOT NULL,
    Estado VARCHAR(20) NOT NULL CHECK (Estado IN ('Activa', 'Finalizada'))
);
`;

function crearTablas() {
  return db
    .query(sql)
    .then(() => {
      console.log("Tablas creadas correctamente");
    })
    .catch((err) => {
      console.error("Error creando las tablas:", err);
      throw err;
    });
}

module.exports = crearTablas;
