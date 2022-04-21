const MainHelper = require("../helpers/main_helper");
const Individual = require("../models/individual");

const LoginValidator = require("../validators/login_validator");

class IndividualController {
    static async login(req, res) {
        const validator = new LoginValidator(req);
        if (validator.fails()) {
            return MainHelper.response422(
                res,
                "Some validation error occurred!",
                validator.errors().all()
            );
        }
        try {
            const individual = await Individual.findOne(
                {
                    email: validator.validated.email,
                    isDeleted: false,
                    isActive: true,
                }
            )
            if (individual) {
                return MainHelper.response200(
                    res,
                    "Login Successful!",
                    individual.toObject()
                );
            } else {
                return MainHelper.response404(
                    res,
                    "Email is not registered with Us.!",
                );
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }
}

module.exports = IndividualController
