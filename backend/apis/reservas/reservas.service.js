const { obtenerReservasRepository, obtenerReservasPorIdRepository, crearReservaRepository, actualizarReservaRepository, eliminarReservaRepository, obtenerReservasPorUsuarioRepository, devolverReservaRepository } = require("./reservas.repository")

async function obtenerReservas() {
  return await obtenerReservasRepository();
}

async function obtenerReservasPorId(id) {
  const reservas = await obtenerReservasPorIdRepository(id);

  if (reservas.length === 0) {
    return {
      error: {
        code: "001",
        mensaje: "Elemento no encontrado",
        estado: 404,
      },
    };
  }

  return reservas[0];
}

async function crearReserva(id_usuario, id_libro, fecha_inicio, fecha_fin) {
  const reserva = await crearReservaRepository(id_usuario, id_libro, fecha_inicio, fecha_fin);

  if (reserva.length === 0) {
    return {
      error: {
        code: "002",
        mensaje: "No se pudo crear la reserva",
        estado: 500,
      },
    };
  }

  return reserva[0];
}

async function actualizarReserva(id_usuario, id_libro, fecha_inicio, fecha_fin, estado, id) {
    const reserva = await actualizarReservaRepository(id_usuario, id_libro, fecha_inicio, fecha_fin, estado, id);

    if (reserva.length === 0) {
      return {
        error: {
          code: "001",
          mensaje: "Elemento no encontrado",
          estado: 404,
        },
      };
    }

    return reserva[0];
}

async function eliminarReserva(id) {
    const reserva = await eliminarReservaRepository(id);

    if (reserva.length === 0) {
      return {
        error: {
          code: "001",
          mensaje: "Elemento no encontrado",
          estado: 404,
        },
      };
    }

    return reserva[0];
}

async function obtenerReservasPorUsuario(usuario_id) {
    return await obtenerReservasPorUsuarioRepository(usuario_id);
}

async function devolverReserva(id) {
    const reserva = await devolverReservaRepository(id);

    if (reserva.resultReserva.length === 0) {
      return {
        error: {
          code: "001",
          mensaje: "Reserva no encontrada",
          estado: 404,
        },
      };
    }

    if (reserva.resultLibro.length === 0) {
      return {
        error: {
          code: "001",
          mensaje: "Libro no encontrado",
          estado: 404,
        },
      };
    }

    return reserva.resultReserva[0];
}

module.exports = {
  obtenerReservas: obtenerReservas,
  obtenerReservasPorId: obtenerReservasPorId,
  crearReserva: crearReserva,
  actualizarReserva: actualizarReserva,
  eliminarReserva: eliminarReserva,
  obtenerReservasPorUsuario: obtenerReservasPorUsuario,
  devolverReserva: devolverReserva,
};