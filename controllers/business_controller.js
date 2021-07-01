const JWT = require("jsonwebtoken");

const Business = require('../models/business');
const ApiToken = require("../models/api_token");

const LoginValidator = require('../validators/login_validator');

const MainHelper = require('../helpers/main_helper');

class BusinessController {

    static async update(req, res) {
        // const validator = new RegisterValidator(req);
        // if (validator.fails()) {
        //     return MainHelper.response422(
        //         res,
        //         "Some validation error occurred!",
        //         validator.errors().all()
        //     );
        // }

        const validated = req.body;
        delete validated.email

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
        try {
            let business = await Business.findOneAndUpdate({email: req.business.email}, validated, {new: true});
            if (business) {
                return MainHelper.response200(res, "Business Updated Successfully!", business.toObject());
            } else {
                return MainHelper.response422(
                    res,
                    "Business Update Failed!"
                );
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }
}

module.exports = BusinessController;
