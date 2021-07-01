const MainHelper = require('../helpers/main_helper');
const Business = require('../models/business');
const Individual = require('../models/individual');


const RegisterIndividualValidator = require('../validators/register_individual_validator')
const RegisterBusinessValidator = require('../validators/register_business_validator')


class RegisterController {

    static async register(req, res) {
        let {email, userType} = req.body;
        try {
            let resp = await RegisterController.checkIfUserExists(email, userType);
            if (resp !== 404) {
                return MainHelper.response422(res, "Email already in use!", {
                    email: ["Email already in use!"],
                });
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
        try {
            if (userType) {
                switch (userType) {
                    case 'individual': {
                        let user = await RegisterController.registerIndividual(req.body);
                        return MainHelper.response200(
                            res,
                            "Registration Successful!",
                            user.toObject()
                        );
                    }
                    case 'business': {
                        let user = await RegisterController.registerBusiness(req.body);
                        return MainHelper.response200(
                            res,
                            "Registration Successful!",
                            user.toObject()
                        );
                    }
                }
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }

        // RegisterController.checkIfUserExists(email, userType);
        // Business.findOne({email: validated.email})
        //     .then((user) => {
        //         if (user) {
        //             // user exists
        //             if (user.email === validated.email) {
        //                 return MainHelper.response422(res, "Email already in use!", {
        //                     email: ["Email already in use!"],
        //                 });
        //             }
        //             // if (user.name === validated.name) {
        //             //     return MainHelper.response422(res, "Name already in use!", {name: ["Name already in use!"]});
        //             // }
        //         } else {
        //             Business.create(validated)
        //                 .then((business) => {
        //                     return MainHelper.response200(
        //                         res,
        //                         "Registration Successful!",
        //                         business.toObject()
        //                     );
        //                 })
        //                 .catch((err) => {
        //                     console.log(err);
        //                     return MainHelper.response500(res);
        //                 });
        //         }
        //     })
        //     .catch((err) => {
        //         console.log(err);
        //         return MainHelper.response500(res);
        //     });
    }

    static async registerIndividual(data) {
        const validator = new RegisterIndividualValidator({body: data});
        if (validator.fails()) {
            throw {
                message: "Some validation error occurred!",
                data: validator.errors().all()
            }
        }
        const validated = validator.validated;
        try {
            let individual = await Individual.create(validated)
            if (individual) {
                return individual
            }
        } catch (e) {
            throw e
        }
    }

    static async registerBusiness(data) {
        const validator = new RegisterBusinessValidator({body: data});
        if (validator.fails()) {
            throw {
                message: "Some validation error occurred!",
                data: validator.errors().all()
            }
        }
        const validated = validator.validated;
        try {
            let business = await Business.create(validated)
            if (business) {
                return business
            }
        } catch (e) {
            throw e
        }
    }

    static async checkIfUserExists(email, userType) {
        let res = null;
        switch (userType) {
            case 'individual' : {
                res = await Individual.findOne({
                    email: email,
                    isDeleted: false,
                    isActive: true,
                });
                if (res) {
                    return res
                } else {
                    return 404
                }
            }
            case 'business' : {
                res = await Business.findOne({
                    email: email,
                    isDeleted: false,
                    isActive: true,
                });
                if (res) {
                    return res
                } else {
                    return 404
                }
            }
        }
    }
}

module.exports = RegisterController
