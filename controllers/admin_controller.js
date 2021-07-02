const JWT = require("jsonwebtoken");

const Admin = require('../models/admin');
const ApiToken = require("../models/api_token");

const LoginValidator = require('../validators/login_validator');

const MainHelper = require('../helpers/main_helper');

class AdminController {

    static login(req, res) {
        const validator = new LoginValidator(req);
        let ipAddress = req.connection.remoteAddress;
        if (validator.fails()) {
            return MainHelper.validationResponse(res, validator.errors().all());
        }

        const validated = validator.validated;
        console.log(validated.email)

        Admin.findOne({email: validated.email})
            .then(admin => {
                if (!admin) {
                    return MainHelper.response422(res, "Admin not found!", {username: ["Admin not found!"]})
                } else {
                    if (!admin.compareHash(validated.password)) {

                        MainHelper.createLoginLog('Admin', admin.id, ipAddress, 0);
                        return MainHelper.response422(res,
                            "Password incorrect!",
                            {
                                password: ["Password incorrect!"]
                            })
                    }
                    JWT.sign(admin.toObject(), process.env.APP_KEY, {expiresIn: "365 days"}, function (err, token) {
                            console.log(process.env.APP_KEY)
                            if (err) {
                                throw err;
                            }
                            ApiToken.create({email: admin.email, token: token})
                                .then(apiToken => {
                                    MainHelper.createLoginLog('Admin', admin.id, ipAddress, 1);
                                    return MainHelper.response200(res,
                                        "Login Successful!",
                                        Object.assign(apiToken.toObject(), admin.toObject()));
                                })
                                .catch(err => {
                                    throw err;
                                });
                        }
                    );
                }
            })
            .catch(e => {
                console.log('error')
                console.log(e);
                return MainHelper.response500(res);
            });
    }

    static async register(req, res) {
        try {
            let admin = await Admin.create(req.body)
            if (admin) {
                return MainHelper.response200(
                    res,
                    "Registration Successful!",
                    admin.toObject()
                );
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }
}

module.exports = AdminController;
