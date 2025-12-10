const express = require("express");
const router = express.Router();
const { validarLibro } = require("../../middleware/libros/validacion")
const { obtenerLibrosController, obtenerLibrosPorIdController, crearLibroController, actualizarLibroController, eliminarLibroController } = require("./libros.controller")

// Obtener todos los libros
router.get("/", obtenerLibrosController);

// Obtener un libro por ID
router.get("/:id", obtenerLibrosPorIdController)

// Crear un nuevo libro
router.post("/",validarLibro, crearLibroController);

// Actualizar un libro
router.put("/:id",validarLibro, actualizarLibroController);

// Eliminar un libro
router.delete("/:id", eliminarLibroController);

module.exports = router;
