function validarLibro(req, res, next) {
  const { autor, titulo, anio, edicion, estado } = req.body;

  if (!autor || !titulo || !anio || !edicion || !estado) {
    return res.status(400).json({
      error: {
        message: "Autor, Titulo, Año, Edicion y Estado son obligatorios",
      },
    });
  }

  if (typeof autor !== "string") {
    return res.status(400).json({
      error: {
        message: "El autor debe ser un string",
      },
    });
  }

  if (typeof titulo !== "string") {
    return res.status(400).json({
      error: {
        message: "El titulo debe ser un string",
      },
    });
  }

  if (typeof anio !== "number") {
    return res.status(400).json({
      error: {
        message: "El anio debe ser un number",
      },
    });
  }

  if (typeof edicion !== "string") {
    return res.status(400).json({
      error: {
        message: "La edicion debe ser un string",
      },
    });
  }

  if (typeof estado !== "string") {
    return res.status(400).json({
      error: {
        message: "La edicion debe ser un string",
      },
    });
  }

  next();
}

module.exports = {
    validarLibro: validarLibro
}