const db = require("../../database/conexion");

async function obtenerReservasRepository() {
    const resultadoDeConsulta = await db.query("SELECT * FROM reserva");

    return resultadoDeConsulta.rows;
}

async function obtenerReservasPorIdRepository(id) {
    const resultadoDeConsulta = await db.query(
        "SELECT * FROM reserva WHERE id_reserva = $1",
        [id]
    );

    return resultadoDeConsulta.rows;
}

async function crearReservaRepository(id_usuario, id_libro, fecha_inicio, fecha_fin) {
    const resultadoDeConsulta = await db.query(
      "INSERT INTO reserva (id_usuario, id_libro, fecha_inicio, fecha_fin, estado) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [id_usuario, id_libro, fecha_inicio, fecha_fin, "Activa"]
    );

    // Cambiar el estado del libro a 'Reservado'
    await db.query("UPDATE libro SET estado = $1 WHERE id_libro = $2", ["Reservado", id_libro]);

    return resultadoDeConsulta.rows;
}

async function actualizarReservaRepository(id_usuario, id_libro, fecha_inicio, fecha_fin, estado, id) {
    const resultadoDeConsulta = await db.query(
      "UPDATE reserva SET id_usuario = $1, id_libro = $2, fecha_inicio = $3, fecha_fin = $4, estado = $5 WHERE id_reserva = $6 RETURNING *",
      [id_usuario, id_libro, fecha_inicio, fecha_fin, estado, id]
    );

    return resultadoDeConsulta.rows;
}

async function eliminarReservaRepository(id) {
    const resultadoDeConsulta = await db.query(
      "DELETE FROM reserva WHERE id_reserva = $1 RETURNING *",
      [id]
    );

    return resultadoDeConsulta.rows;
}

async function obtenerReservasPorUsuarioRepository(usuario_id) {
    const resultadoDeConsulta = await db.query(
      `SELECT r.*, l.Autor, l.Titulo, l.Año, l.Edicion, r.estado
       FROM reserva r
       JOIN libro l ON r.id_libro = l.id_libro
       WHERE r.id_usuario = $1`,
      [usuario_id]
    );

    return resultadoDeConsulta.rows;
}

async function devolverReservaRepository(id) {
    const resultadoDeConsulta = await db.query(
      "SELECT * FROM reserva WHERE id_reserva = $1",
      [id]
    );

    await db.query(
      "UPDATE reserva SET estado = 'Finalizada' WHERE id_reserva = $1 RETURNING *",
      [id]
    );

    const libroid = resultadoDeConsulta.rows[0].id_libro;

    const resultadoLibro = await db.query(
      "UPDATE libro SET estado = $1 WHERE id_libro = $2 RETURNING *",
      ["Disponible", libroid]
    );

    return {
      resultReserva: resultadoDeConsulta.rows,
      resultLibro: resultadoLibro.rows
    };
}

module.exports = {
  obtenerReservasRepository: obtenerReservasRepository,
  obtenerReservasPorIdRepository: obtenerReservasPorIdRepository,
  crearReservaRepository: crearReservaRepository,
  actualizarReservaRepository: actualizarReservaRepository,
  eliminarReservaRepository: eliminarReservaRepository,
  obtenerReservasPorUsuarioRepository: obtenerReservasPorUsuarioRepository,
  devolverReservaRepository: devolverReservaRepository,
};
