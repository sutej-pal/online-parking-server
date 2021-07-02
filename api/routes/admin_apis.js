const express = require('express');
const Router = express.Router();

const AdminAuthMiddleware = require('../middleware/admin_auth_middleware');
/**
 * Controllers
 */
const AdminController = require('../../controllers/admin_controller');
const VehicleController = require('../../controllers/vehicle_controller');


Router.post('/login', AdminController.login);
Router.post('/register', AdminController.register);

Router.get('/vehicle', VehicleController.index);
Router.post('/vehicle', VehicleController.create);
Router.patch('/vehicle/:id', VehicleController.update);
Router.delete('/vehicle/:id', VehicleController.delete);

module.exports = Router;
