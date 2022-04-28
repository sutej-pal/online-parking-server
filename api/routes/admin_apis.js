const express = require('express');
const Router = express.Router();

const AdminAuthMiddleware = require('../middleware/admin_auth_middleware');
/**
 * Controllers
 */
const AdminController = require('../../controllers/admin_controller');
const VehicleController = require('../../controllers/vehicle_controller');
const BillingTypesController = require("../../controllers/billing_type_controller");
const CountryStateCityController = require("../../controllers/country_state_city_controller");


Router.post('/login', AdminController.login);
Router.post('/register', AdminController.register);

Router.get('/csc', CountryStateCityController.create);

Router.get('/vehicle', VehicleController.index);
Router.post('/vehicle', VehicleController.create);
Router.patch('/vehicle/:id', VehicleController.update);
Router.delete('/vehicle/:id', VehicleController.delete);

Router.get('/billing-type', BillingTypesController.index);
Router.post('/billing-type', BillingTypesController.create);
Router.patch('/billing-type/:id', BillingTypesController.update);
Router.delete('/billing-type/:id', BillingTypesController.delete);

module.exports = Router;
