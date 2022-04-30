const Router = require("./test");

const RegisterController = require('../../controllers/register_controller')
const ForgotPasswordController = require("../../controllers/forgot_password_controller");
const IndividualController = require("../../controllers/individual_controller");
const ParkingLotSearchController = require("../../controllers/parking_lot_search_controller");
const BookingController = require("../../controllers/booking_controller");
const VehicleController = require("../../controllers/vehicle_controller");
const PaymentsController = require("../../controllers/payments_controller");

Router.post('/sign-up', RegisterController.registerIndividual);
Router.post('/login', IndividualController.login);
Router.post('/forgot-password', ForgotPasswordController.forgotPassword);

Router.get('/vehicle', VehicleController.index);

// Search Parking Lots APIs

Router.post('/search', ParkingLotSearchController.search);

// Book

Router.post('/create-order', PaymentsController.create);
Router.post('/verify-payment', PaymentsController.verifyPayment);
Router.post('/book', BookingController.create);

module.exports = Router
