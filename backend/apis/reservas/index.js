const express = require("express");
const router = express.Router();
const {validarReserva} = require("../../middleware/reservas/validacion")
const { obtenerReservasController, obtenerReservasPorIdController, crearReservaController, actualizarReservaController, eliminarReservaController, obtenerReservasPorUsuarioController, devolverReservaController } = require("./reservas.controller")

// Obtener todas las reservas
router.get("/", obtenerReservasController);

// Obtener una reserva por ID
router.get("/:id", obtenerReservasPorIdController);

// Crear una nueva reserva
router.post("/", validarReserva, crearReservaController);

// Actualizar una reserva
router.put("/:id",validarReserva, actualizarReservaController);

// Eliminar una reserva
router.delete("/:id", eliminarReservaController);

// Obtener reservas por usuario con datos del libro (HISTORIAL DE RESERVAS POR USUARIO)
router.get("/usuario/:usuario_id", obtenerReservasPorUsuarioController);

// Devolver una reserva
router.put("/:id/devolver", devolverReservaController);

module.exports = router;
