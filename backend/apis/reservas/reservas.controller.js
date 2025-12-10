const { obtenerReservas, obtenerReservasPorId, crearReserva, actualizarReserva, eliminarReserva, obtenerReservasPorUsuario, devolverReserva } = require("./reservas.service");

async function obtenerReservasController(req, res) {
  try {
    const reservas = await obtenerReservas();
    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener las reservas" });
  }
}

async function obtenerReservasPorIdController(req, res) {
  try {
    const { id } = req.params;
    const reservas = await obtenerReservasPorId(id);

    if (reservas.error) {
      const { codigo, mensaje, estado } = reservas.error;
      const mensajeError = {
        error: {
          codigo: codigo,
          mensaje: mensaje,
        },
      };

      if (["001", "002"].includes(codigo)) {
        return res.status(estado).json(mensajeError);
      }

      console.error(`Error inesperado obteniendo reserva:`, reservas.error);
      return res.status(500).json({
        error: {
          codigo: 500,
          mensaje: "Error de servidor",
        },
      });
    }

    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener la reserva" });
  }
}

async function crearReservaController(req, res) {
  try {
    const { id_usuario, id_libro, fecha_inicio, fecha_fin } = req.body;
    const reserva = await crearReserva(id_usuario, id_libro, fecha_inicio, fecha_fin);

    if (reserva.error) {
      const { codigo, mensaje, estado } = reserva.error;
      const mensajeError = {
        error: {
          codigo: codigo,
          mensaje: mensaje,
        },
      };

      if (["001", "002"].includes(codigo)) {
        return res.status(estado).json(mensajeError);
      }

      console.error(`Error inesperado creando reserva:`, reserva.error);
      return res.status(500).json({
        error: {
          codigo: 500,
          mensaje: "Error de servidor",
        },
      });
    }

    res.status(201).json(reserva);
  } catch (error) {
    console.error("Error al crear la reserva:", error);
    res.status(500).json({ error: "Error al crear la reserva" });
  }
}

async function actualizarReservaController(req, res) {
    try {
      const { id } = req.params;
      const { id_usuario, id_libro, fecha_inicio, fecha_fin, estado } = req.body;
      const reserva = await actualizarReserva(id_usuario, id_libro, fecha_inicio, fecha_fin, estado, id);
      
      if (reserva.error) {
        const { codigo, mensaje, estado } = reserva.error;
        const mensajeError = {
          error: {
            codigo: codigo,
            mensaje: mensaje,
          },
        };

        if (["001", "002"].includes(codigo)) {
          return res.status(estado).json(mensajeError);
        }

        console.error(`Error inesperado actualizando reserva:`, reserva.error);
        return res.status(500).json({
          error: {
            codigo: 500,
            mensaje: "Error de servidor",
          },
        });
      }

      res.status(200).json(reserva);
    } catch (error) {
      res.status(500).json({ error: "Error al actualizar la reserva" });
    }
}

async function eliminarReservaController(req, res) {
    try {
      const { id } = req.params;
      const reserva = await eliminarReserva(id);
      
      if (reserva.error) {
        const { codigo, mensaje, estado } = reserva.error;
        const mensajeError = {
          error: {
            codigo: codigo,
            mensaje: mensaje,
          },
        };

        if (["001", "002"].includes(codigo)) {
          return res.status(estado).json(mensajeError);
        }

        console.error(`Error inesperado eliminando reserva:`, reserva.error);
        return res.status(500).json({
          error: {
            codigo: 500,
            mensaje: "Error de servidor",
          },
        });
      }
      
      res.status(200).json({ mensaje: "reserva eliminada correctamente" });
    } catch (error) {
      res.status(500).json({ error: "Error al eliminar la reserva" });
    }
}

async function obtenerReservasPorUsuarioController(req, res) {
    try {
      const { usuario_id } = req.params;
      const reservas = await obtenerReservasPorUsuario(usuario_id);
      res.status(200).json(reservas);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener las reservas del usuario" });
    }
}

async function devolverReservaController(req, res) {
    try {
      const { id } = req.params;

      const reserva = await devolverReserva(id);

      if (reserva.error) {
        const { codigo, mensaje, estado } = reserva.error;
        const mensajeError = {
          error: {
            codigo: codigo,
            mensaje: mensaje,
          },
        };

        if (["001", "002"].includes(codigo)) {
          return res.status(estado).json(mensajeError);
        }

        console.error(`Error inesperado eliminando reserva:`, reserva.error);
        return res.status(500).json({
          error: {
            codigo: 500,
            mensaje: "Error de servidor",
          },
        });
      }

      res.status(200).json(reserva);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error al registrar devolución" });
    }
}

module.exports = {
  obtenerReservasController: obtenerReservasController,
  obtenerReservasPorIdController: obtenerReservasPorIdController,
  crearReservaController: crearReservaController,
  actualizarReservaController: actualizarReservaController,
  eliminarReservaController: eliminarReservaController,
  obtenerReservasPorUsuarioController: obtenerReservasPorUsuarioController,
  devolverReservaController: devolverReservaController,
};
