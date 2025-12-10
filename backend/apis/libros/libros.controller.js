const { obtenerLibros, obtenerLibrosPorId, crearLibro, actualizarLibro, eliminarLibro } = require("./libros.service");

async function obtenerLibrosController(req, res) {
  try {
    const libros = await obtenerLibros();
    res.status(200).json(libros);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los libros" });
  }
}

async function obtenerLibrosPorIdController(req, res) {
    try {
      const { id } = req.params;

      const libro = await obtenerLibrosPorId(id);

      if (libro.error) {
        const { codigo, mensaje, estado } = libro.error;
        const mensajeError = {
          error: {
            codigo: codigo,
            mensaje: mensaje,
          },
        };
        
        if (["001", "002"].includes(codigo)) {
          return res.status(estado).json(mensajeError);
        }

        console.error(`Error inesperado obteniendo libro:`, libro.error);
        return res.status(500).json({
          error: {
            codigo: 500,
            mensaje: "Error de servidor",
          },
        });
      }

      res.status(200).json(libro);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener el libro" });
    }
}

async function crearLibroController(req, res) {
    try {
      const { autor, titulo, anio, edicion, estado, imagen } = req.body;
      const libro = await crearLibro(autor, titulo, anio, edicion, estado, imagen);

      if (libro.error) {
        const { codigo, mensaje, estado } = libro.error;
        const mensajeError = {
          error: {
            codigo: codigo,
            mensaje: mensaje,
          },
        };
        
        if (["001", "002"].includes(codigo)) {
          return res.status(estado).json(mensajeError);
        }

        console.error(`Error inesperado creando libro:`, libro.error);
        return res.status(500).json({
          error: {
            codigo: 500,
            mensaje: "Error de servidor",
          },
        });
      }

      res.status(201).json(libro);
    } catch (error) {
      res.status(500).json({ error: "Error al crear el libro" });
    }
}

async function actualizarLibroController(req, res) {
  try {
    const { id } = req.params;
    const { autor, titulo, anio, edicion, estado, imagen } = req.body;
    const libro = await actualizarLibro(autor, titulo, anio, edicion, estado, imagen, id);
    
    if (libro.error) {
      const { codigo, mensaje, estado } = libro.error;
      const mensajeError = {
        error: {
          codigo: codigo,
          mensaje: mensaje,
        },
      };

      if (["001", "002"].includes(codigo)) {
        return res.status(estado).json(mensajeError);
      }

      console.error(`Error inesperado actualizando libro:`, libro.error);
      return res.status(500).json({
        error: {
          codigo: 500,
          mensaje: "Error de servidor",
        },
      });
    }
    
    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el libro" });
  }
}

async function eliminarLibroController (req, res) {
  try {
    const { id } = req.params;
    const libro = await eliminarLibro(id);
    if (libro.error) {
      const { codigo, mensaje, estado } = libro.error;
      const mensajeError = {
        error: {
          codigo: codigo,
          mensaje: mensaje,
        },
      };
      
      if (["001", "002"].includes(codigo)) {
        return res.status(estado).json(mensajeError);
      }

      console.error(`Error inesperado eliminando libro:`, libro.error);
      return res.status(500).json({
        error: { 
          codigo: 500, 
          mensaje: "Error de servidor",
        },
      });
    }
    
    res.status(200).json({ mensaje: "libro eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el libro" });
  }
}

module.exports = {
  obtenerLibrosController: obtenerLibrosController,
  obtenerLibrosPorIdController: obtenerLibrosPorIdController,
  crearLibroController: crearLibroController,
  actualizarLibroController: actualizarLibroController,
  eliminarLibroController: eliminarLibroController,
};