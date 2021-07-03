const express = require('express');
const Router = express.Router();

const LoginController = require('../../controllers/login_controller')

/**
 * Business Controllers
 */

const BusinessController = require('../../controllers/business_controller')
const BusinessAuthMiddleware = require("../middleware/business_auth_middleware");
const RegisterController = require("../../controllers/register_controller");
const ParkingLotController = require("../../controllers/parking_lot_controller");
const VehicleController = require("../../controllers/vehicle_controller");

/**
 * Admin Routes
 */


/**
 * Business Routes
 */
Router.post('/register', RegisterController.register);
Router.post('/login', LoginController.login);

Router.patch('/business/update', BusinessAuthMiddleware, BusinessController.update);


// Parking Lots APIS

Router.get('/business/parking-lot', BusinessAuthMiddleware, ParkingLotController.index);
Router.get('/business/parking-lot/:id', BusinessAuthMiddleware, ParkingLotController.getById);
Router.post('/business/parking-lot', BusinessAuthMiddleware, ParkingLotController.register);
Router.patch('/business/parking-lot/:id', BusinessAuthMiddleware, ParkingLotController.update);
Router.delete('/business/parking-lot/:id', BusinessAuthMiddleware, ParkingLotController.delete);

// Vehicle APIS

Router.get('/business/vehicle', BusinessAuthMiddleware, VehicleController.index);
// Router.get('/business/vehicle/:id', BusinessAuthMiddleware, VehicleController.getById);
Router.post('/business/vehicle', BusinessAuthMiddleware, VehicleController.create);
Router.patch('/business/vehicle/:id', BusinessAuthMiddleware, VehicleController.update);
Router.delete('/business/vehicle/:id', BusinessAuthMiddleware, VehicleController.delete);

module.exports = Router;
