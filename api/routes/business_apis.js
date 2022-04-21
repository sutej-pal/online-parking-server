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
const ParkingLotSearchController = require("../../controllers/parking_lot_search_controller");
const BookingController = require("../../controllers/booking_controller");

Router.post('/register', RegisterController.registerBusiness);
Router.post('/login', LoginController.login);

// Search Parking Lots APIs

Router.post('/search', ParkingLotSearchController.search);

// Book

Router.post('/book', BookingController.create);


Router.patch('/update', BusinessAuthMiddleware, BusinessController.update);
Router.patch('/update', BusinessAuthMiddleware, BusinessController.update);


// Parking Lots APIS

Router.get('/parking-lot', BusinessAuthMiddleware, ParkingLotController.index);
Router.get('/parking-lot/:id', BusinessAuthMiddleware, ParkingLotController.getById);
Router.post('/parking-lot', BusinessAuthMiddleware, ParkingLotController.register);
Router.patch('/parking-lot/:id', BusinessAuthMiddleware, ParkingLotController.update);
Router.delete('/parking-lot/:id', BusinessAuthMiddleware, ParkingLotController.delete);

// Vehicle APIS

Router.get('/vehicle', VehicleController.index);
// Router.get('/vehicle/:id', BusinessAuthMiddleware, VehicleController.getById);
Router.post('/vehicle', BusinessAuthMiddleware, VehicleController.create);
Router.patch('/vehicle/:id', BusinessAuthMiddleware, VehicleController.update);
Router.delete('/vehicle/:id', BusinessAuthMiddleware, VehicleController.delete);

module.exports = Router;
