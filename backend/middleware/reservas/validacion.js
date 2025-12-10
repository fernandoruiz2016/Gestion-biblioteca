function validarReserva(req, res, next) {
  const { id_usuario, id_libro, fecha_inicio, fecha_fin } = req.body;

  if (!id_usuario || !id_libro || !fecha_inicio || !fecha_fin) {
    return res.status(400).json({
      error: {
        message: "Todos los campos son obligatorios",
      },
    });
  }

  if (typeof id_usuario !== "number") {
    return res.status(400).json({
      error: {
        message: "El id_usuario debe ser un number",
      },
    });
  }

  if (typeof id_libro !== "number") {
    return res.status(400).json({
      error: {
        message: "El id_libro debe ser un number",
      },
    });
  }

  if (typeof fecha_inicio !== "string" || typeof fecha_fin !== "string") {
    return res.status(400).json({
      error: {
        message: "Las fechas deben ser string (YYYY-MM-DD)",
      },
    });
  }

  // Validar formato de fecha
  const esFechaValida = (fecha) => {
    const strFecha = new Date(fecha);
    return !isNaN(strFecha.getTime());
  };

  if (!esFechaValida(fecha_inicio) || !esFechaValida(fecha_fin)) {
    return res.status(400).json({
      error: { message: "Las fechas no son válidas" },
    });
  }

  // Validar que la fecha de fin sea mayor a la de inicio
  if (new Date(fecha_fin) < new Date(fecha_inicio)) {
    return res.status(400).json({
      error: {
        message: "La fecha de fin no puede ser anterior a la de inicio",
      },
    });
  }

  next();
}

module.exports = {
    validarReserva: validarReserva
}