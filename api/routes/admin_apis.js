const express = require('express');
const Router = express.Router();

const AdminAuthMiddleware = require('../middleware/admin_auth_middleware');
/**
 * Controllers
 */
const AdminController = require('../../controllers/admin_controller');


Router.post('/login', AdminController.login);

module.exports = Router;