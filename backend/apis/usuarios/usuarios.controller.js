const { obtenerUsuarios, obtenerUsuarioPorId, crearUsuario, actualizarUsuario, eliminarUsuario } = require("./usuarios.service");

async function obtenerUsuariosController(req, res) {
  try {
    const usuarios = await obtenerUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los usuarios" });
  }
}

async function obtenerUsuariosPorIdController(req, res) {
  try {
    const { id } = req.params;
    const usuario = await obtenerUsuarioPorId(id);

    if (usuario.error) {
      const { codigo, mensaje, estado } = usuario.error;
      const mensajeError = {
        error: {
          codigo: codigo,
          mensaje: mensaje,
        },
      };

      if (["001", "002"].includes(codigo)) {
        return res.status(estado).json(mensajeError);
      }

      console.error(`Error inesperado obteniendo usuario:`, usuario.error);
      return res.status(500).json({
        error: {
          codigo: 500,
          mensaje: "Error de servidor",
        },
      });
    }

    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el usuario" });
  }
}

async function crearUsuarioController(req, res) {
  try {
    const { nombre, apellido, dni, telefono } = req.body;
    const usuario = await crearUsuario(nombre, apellido, dni, telefono);

    if (usuario.error) {
      const { codigo, mensaje, estado } = usuario.error;
      const mensajeError = {
        error: {
          codigo: codigo,
          mensaje: mensaje,
        },
      };

      if (["001", "002"].includes(codigo)) {
        return res.status(estado).json(mensajeError);
      }

      console.error(`Error inesperado creando usuario:`, usuario.error);
      return res.status(500).json({
        error: {
          codigo: 500,
          mensaje: "Error de servidor",
        },
      });
    }

    res.status(201).json(usuario);
  } catch (error) {
    res.status(500).json({ error: "Error al crear el usuario" });
  }
}

async function actualizarUsuarioController(req, res) {
    try {
      const { id } = req.params;
      const { nombre, apellido, dni, telefono } = req.body;
      const usuario = await actualizarUsuario(nombre, apellido, dni, telefono, id)
      
      if (usuario.error) {
        const { codigo, mensaje, estado } = usuario.error;
        const mensajeError = {
          error: {
            codigo: codigo,
            mensaje: mensaje,
          },
        };

        if (["001", "002"].includes(codigo)) {
          return res.status(estado).json(mensajeError);
        }

        console.error(`Error inesperado actualizando usuario:`, usuario.error);
        return res.status(500).json({
          error: {
            codigo: 500,
            mensaje: "Error de servidor",
          },
        });
      }

      res.status(200).json(usuario);
    } catch (error) {
      res.status(500).json({ error: "Error al actualizar el usuario" });
    }
}

async function eliminarUsuarioController(req, res) {
  try {
    const { id } = req.params;
    const usuario = await eliminarUsuario(id);

    if (usuario.error) {
      const { codigo, mensaje, estado } = usuario.error;
      const mensajeError = {
        error: {
          codigo: codigo,
          mensaje: mensaje,
        },
      };

      if (["001", "002"].includes(codigo)) {
        return res.status(estado).json(mensajeError);
      }

      console.error(`Error inesperado eliminando usuario:`, usuario.error);
      return res.status(500).json({
        error: {
          codigo: 500,
          mensaje: "Error de servidor",
        },
      });
    }
    res.status(200).json({ mensaje: "usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el usuario" });
  }
}

module.exports = {
  obtenerUsuariosController: obtenerUsuariosController,
  obtenerUsuariosPorIdController: obtenerUsuariosPorIdController,
  crearUsuarioController: crearUsuarioController,
  actualizarUsuarioController: actualizarUsuarioController,
  eliminarUsuarioController: eliminarUsuarioController,
};
