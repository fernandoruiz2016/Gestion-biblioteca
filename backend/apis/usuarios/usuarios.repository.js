const db = require("../../database/conexion");

async function obtenerUsuariosRepository() {
    const resultadoDeConsulta = await db.query("SELECT * FROM usuario");

    return resultadoDeConsulta.rows
}

async function obtenerUsuarioPorIdRepository(id) {
    const resultadoDeConsulta = await db.query(
      "SELECT * FROM usuario WHERE id_usuario = $1",
      [id]
    );

    return resultadoDeConsulta.rows;
}

async function crearUsuarioRepository(nombre, apellido, dni, telefono) {
    const resultadoDeConsulta = await db.query(
      "INSERT INTO usuario (nombre, apellido, dni, telefono) VALUES ($1, $2, $3, $4) RETURNING *",
      [nombre, apellido, dni, telefono]
    );

    return resultadoDeConsulta.rows;
}

async function actualizarUsuarioRepository(nombre, apellido, dni, telefono, id) {
    const resultadoDeConsulta = await db.query(
      "UPDATE usuario SET nombre = $1, apellido = $2, dni = $3, telefono = $4 WHERE id_usuario = $5 RETURNING *",
      [nombre, apellido, dni, telefono, id]
    );

    return resultadoDeConsulta.rows;
}

async function eliminarUsuarioRepository(id) {
    const resultadoDeConsulta = await db.query(
      "DELETE FROM usuario WHERE id_usuario = $1 RETURNING *",
      [id]
    );

    return resultadoDeConsulta.rows;
}

module.exports = {
  obtenerUsuariosRepository: obtenerUsuariosRepository,
  obtenerUsuarioPorIdRepository: obtenerUsuarioPorIdRepository,
  crearUsuarioRepository: crearUsuarioRepository,
  actualizarUsuarioRepository: actualizarUsuarioRepository,
  eliminarUsuarioRepository: eliminarUsuarioRepository,
};