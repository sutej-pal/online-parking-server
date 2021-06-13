const express = require('express');
const Router = express.Router();

const LoginController = require('../../controllers/login_controller')

/**
 * Business Controllers
 */

const BusinessController = require('../../controllers/business_controller')

/**
 * Business Routes
 */
Router.post('/register', BusinessController.create);
Router.post('/login', LoginController.login);

module.exports = Router;