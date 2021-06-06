const JWT = require("jsonwebtoken");

const Business = require('../models/business');
const ApiToken = require("../models/api_token");

const LoginValidator = require('../validators/login_validator');

const MainHelper = require('../helpers/main_helper');

class BusinessController {

    static async create(req, res) {
        // const validator = new RegisterValidator(req);
        // if (validator.fails()) {
        //     return MainHelper.response422(
        //         res,
        //         "Some validation error occurred!",
        //         validator.errors().all()
        //     );
        // }

        // const validated = validator.validated;
        const validated = req.body;

        // validate business images

        // if (req.files && req.files.image) {
        //     try {
        //         validated.image = await BusinessController.validateProfileImage(
        //             req.files.image
        //         );
        //     } catch (err) {
        //         return MainHelper.validationResponse(res, err);
        //     }
        // }

        Business.findOne({ email: validated.email })
            .then((user) => {
                if (user) {
                    // user exists
                    if (user.email === validated.email) {
                        return MainHelper.response422(res, "Email already in use!", {
                            email: ["Email already in use!"],
                        });
                    }
                    // if (user.name === validated.name) {
                    //     return MainHelper.response422(res, "Name already in use!", {name: ["Name already in use!"]});
                    // }
                } else {
                    Business.create(validated)
                        .then((business) => {
                            return MainHelper.response200(
                                res,
                                "Registration Successful!",
                                business.toObject()
                            );
                        })
                        .catch((err) => {
                            console.log(err);
                            return MainHelper.response500(res);
                        });
                }
            })
            .catch((err) => {
                console.log(err);
                return MainHelper.response500(res);
            });
    }
}

module.exports = BusinessController;
