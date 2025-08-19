const express = require('express');
const router = express.Router();
const ministerioController = require('../controllers/ministerio.controller');

// ENDPOINTS PARA PERMISOS DE TRANSPORTE
router.get('/verificar-permiso/:id', ministerioController.consultarPermisoTransporte);
router.post('/registrar-permiso', ministerioController.registrarPermisoTransporte);


// ENDPOINTS PARA REGISTRO DE SANIDAD ANIMAL (opcional si implementas este módulo)
router.get('/verificar-sanidad/:identificacion_animal', ministerioController.consultarRegistroSanidad);
router.post('/registrar-sanidad', ministerioController.registrarRegistroSanidad);


module.exports = router;


//router.put('/modificar-permiso/:id', ministerioController.modificarPermisoTransporte);
//router.delete('/eliminar-permiso/:id', ministerioController.eliminarPermisoTransporte);
//router.put('/modificar-sanidad/:identificacion_animal', ministerioController.modificarRegistroSanidad);
//router.delete('/eliminar-sanidad/:identificacion_animal', ministerioController.eliminarRegistroSanidad);