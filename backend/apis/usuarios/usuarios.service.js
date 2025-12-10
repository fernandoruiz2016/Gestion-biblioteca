const { obtenerUsuariosRepository, obtenerUsuarioPorIdRepository, crearUsuarioRepository, actualizarUsuarioRepository, eliminarUsuarioRepository } = require("./usuarios.repository")

async function obtenerUsuarios() {
    return await obtenerUsuariosRepository();
}

async function obtenerUsuarioPorId(id) {
    const usuario = await obtenerUsuarioPorIdRepository(id);

    if (usuario.length === 0) {
      return {
        error: {
          code: "001",
          mensaje: "Elemento no encontrado",
          estado: 404,
        },
      };
    }

    return usuario[0];
}

async function crearUsuario(nombre, apellido, dni, telefono) {
    const usuario = await crearUsuarioRepository(nombre, apellido, dni, telefono);

    if (usuario.length === 0) {
      return {
        error: {
          code: "002",
          mensaje: "No se pudo crear el usuario",
          estado: 500,
        },
      };
    }

    return usuario[0];
}

async function actualizarUsuario(nombre, apellido, dni, telefono, id) {
    const usuario = await actualizarUsuarioRepository(nombre, apellido, dni, telefono, id);

    if (usuario.length === 0) {
      return {
        error: {
          code: "001",
          mensaje: "Elemento no encontrado",
          estado: 404,
        },
      };
    }

    return usuario[0];
}

async function eliminarUsuario(id) {
  const usuario = await eliminarUsuarioRepository(id);

  if (usuario.length === 0) {
    return {
      error: {
        code: "001",
        mensaje: "Elemento no encontrado",
        estado: 404,
      },
    };
  }

  return usuario[0];
}

module.exports = {
  obtenerUsuarios: obtenerUsuarios,
  obtenerUsuarioPorId: obtenerUsuarioPorId,
  crearUsuario: crearUsuario,
  actualizarUsuario: actualizarUsuario,
  eliminarUsuario: eliminarUsuario,
};