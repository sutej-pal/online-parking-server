const Router = require("./test");

const RegisterController = require('../../controllers/register_controller')
const ForgotPasswordController = require("../../controllers/forgot_password_controller");
const IndividualController = require("../../controllers/individual_controller");

Router.post('/sign-up', RegisterController.registerIndividual);
Router.post('/login', IndividualController.login);
Router.post('/forgot-password', ForgotPasswordController.forgotPassword);

module.exports = Router
