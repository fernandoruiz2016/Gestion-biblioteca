const {obtenerLibrosRepository, obtenerLibrosPorIdRepository, crearLibroRepository, actualizarLibroRepository, eliminarLibroRepository} = require("./libros.repository")

async function obtenerLibros() {
    return await obtenerLibrosRepository();
}

async function obtenerLibrosPorId(id) {
    const libros = await obtenerLibrosPorIdRepository(id);

    if (libros.length ===0) {
        return {
            error: {
                code: "001",
                mensaje: "Elemento no encontrado",
                estado: 404
            }
        }
    }

    return libros[0]
}

async function crearLibro(autor, titulo, anio, edicion, estado, imagen) {
    const libro = await crearLibroRepository(autor, titulo, anio, edicion, estado, imagen);

    if (libro.length === 0) {
      return {
        error: {
          code: "002",
          mensaje: "No se pudo crear el libro",
          estado: 500,
        },
      };
    }

    return libro[0];
}

async function actualizarLibro(autor, titulo, anio, edicion, estado, imagen, id) {
  const libro = await actualizarLibroRepository(autor, titulo, anio, edicion, estado, imagen, id);

  if (libro.length === 0) {
    return {
      error: {
        code: "001",
        mensaje: "Elemento no encontrado",
        estado: 404,
      },
    };
  }

  return libro[0];
}

async function eliminarLibro(id) {
  const libro = await eliminarLibroRepository(id);

  if (libro.length === 0) {
    return {
      error: {
        code: "001",
        mensaje: "Elemento no encontrado",
        estado: 404,
      },
    };
  }

  return libro[0];
}


module.exports = {
  obtenerLibros: obtenerLibros,
  obtenerLibrosPorId: obtenerLibrosPorId,
  crearLibro: crearLibro,
  actualizarLibro: actualizarLibro,
  eliminarLibro: eliminarLibro,
};