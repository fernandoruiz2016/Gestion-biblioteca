const express = require("express");
const router = express.Router();
const {validarUsuario} = require("../../middleware/usuarios/validacion")
const { obtenerUsuariosController, obtenerUsuariosPorIdController, crearUsuarioController,actualizarUsuarioController, eliminarUsuarioController } = require("./usuarios.controller")

// Obtener todos los usuarios
router.get("/", obtenerUsuariosController);

// Obtener un usuario por ID
router.get("/:id", obtenerUsuariosPorIdController);

// Crear un nuevo usuario
router.post("/", validarUsuario, crearUsuarioController);

// Actualizar un usuario
router.put("/:id", validarUsuario, actualizarUsuarioController);

// Eliminar un usuario
router.delete("/:id", eliminarUsuarioController);

module.exports = router;
