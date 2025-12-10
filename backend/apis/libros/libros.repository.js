const db = require("../../database/conexion");

async function obtenerLibrosRepository() {
  const resultadoDeConsulta = await db.query("SELECT * FROM libro");

  return resultadoDeConsulta.rows
}

async function obtenerLibrosPorIdRepository(id) {
  const resultadoDeConsulta = await db.query(
    "SELECT * FROM libro WHERE id_libro = $1",
    [id]
  );

  return resultadoDeConsulta.rows
}

async function crearLibroRepository(autor, titulo, anio, edicion, estado, imagen) {
  const resultadoDeConsulta = await db.query(
    "INSERT INTO libro (autor, titulo, año, edicion, estado, imagen) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [autor, titulo, anio, edicion, estado, imagen]
  );

  return resultadoDeConsulta.rows
}

async function actualizarLibroRepository(autor, titulo, anio, edicion, estado, imagen, id) {
  const resultadoDeConsulta = await db.query(
    "UPDATE libro SET autor = $1, titulo = $2, año = $3, Edicion = $4, estado = $5, imagen = $6 WHERE id_libro = $7 RETURNING *",
    [autor, titulo, anio, edicion, estado, imagen, id]
  );

  return resultadoDeConsulta.rows;
}

async function eliminarLibroRepository(id) {
  const resultadoDeConsulta = await db.query(
    "DELETE FROM libro WHERE id_libro = $1 RETURNING *",
    [id]
  );

  return resultadoDeConsulta.rows;
}

module.exports = {
  obtenerLibrosRepository: obtenerLibrosRepository,
  obtenerLibrosPorIdRepository: obtenerLibrosPorIdRepository,
  crearLibroRepository: crearLibroRepository,
  actualizarLibroRepository: actualizarLibroRepository,
  eliminarLibroRepository: eliminarLibroRepository,
};
