const MainHelper = require('../helpers/main_helper');
const Business = require('../models/business');
const Individual = require('../models/individual');


const RegisterIndividualValidator = require('../validators/register_individual_validator')
const RegisterBusinessValidator = require('../validators/register_business_validator')


class RegisterController {

    // static async register(req, res) {
    //     let {email, userType} = req.body;
    //     try {
    //         let resp = await RegisterController.checkIfUserExists(email, userType);
    //         if (resp !== 404) {
    //             return MainHelper.response422(res, "Email already in use!", {
    //                 email: ["Email already in use!"],
    //             });
    //         }
    //     } catch (e) {
    //         console.log(e);
    //         return MainHelper.response500(res);
    //     }
    //     try {
    //         if (userType) {
    //             switch (userType) {
    //                 case 'individual': {
    //                     let user = await RegisterController.registerIndividual(req.body);
    //                     return MainHelper.response200(
    //                         res,
    //                         "Registration Successful!",
    //                         user.toObject()
    //                     );
    //                 }
    //                 case 'business': {
    //                     let user = await RegisterController.registerBusiness(req.body);
    //                     return MainHelper.response200(
    //                         res,
    //                         "Registration Successful!",
    //                         user.toObject()
    //                     );
    //                 }
    //             }
    //         }
    //     } catch (e) {
    //         console.log(e);
    //         return MainHelper.response500(res);
    //     }
    // }

    static async registerIndividual(req, res) {
        try {
            const validator = new RegisterIndividualValidator(req);
            if (validator.fails()) {
                return MainHelper.response422(
                    res,
                    "Some validation error occurred!",
                    validator.errors().all()
                );
            }
            const validated = validator.validated;
            const individualExists = await Individual.findOne({
                email: validator.validated.email
            });
            if (individualExists) {
                return MainHelper.response403(
                    res,
                    "This mail is already registered with us."
                );
            }
            const individual = await Individual.create(validated)
            if (individual) {
                return MainHelper.response200(
                    res,
                    "Registration Successful!",
                    individual.toObject()
                );
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async registerBusiness(req, res) {
        const validator = new RegisterBusinessValidator(req);
        if (validator.fails()) {
            return MainHelper.response422(
                res,
                "Some validation error occurred!",
                validator.errors().all()
            );
        }
        const validated = validator.validated;
        const businessExists = await Business.findOne({
            email: validator.validated.email
        });
        if (businessExists) {
            return MainHelper.response403(
                res,
                "This mail is already registered with us."
            );
        }
        try {
            let business = await Business.create(validated);
            if (business) {
                return MainHelper.response200(
                    res,
                    "Registration Successful!",
                    business.toObject()
                );
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }
}

module.exports = RegisterController
