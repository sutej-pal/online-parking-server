const JWT = require("jsonwebtoken");

const Admin = require('../models/admin');
const Business = require('../models/business');
const Individual = require('../models/individual');
const ApiToken = require('../models/api_token');

const MainHelper = require('../helpers/main_helper');

const LoginValidator = require('../validators/login_validator');

class LoginController {

    static async login(req, res, type) {
        const validator = new LoginValidator(req);
        let ipAddress = req.connection.remoteAddress;
        if (validator.fails()) {
            return MainHelper.validationResponse(res, validator.errors().all());
        }

        const validated = validator.validated;

        try {
            let user = await this.findUser(validated, type);
            if (!user) {
                let message = "Email not found!";
                return MainHelper.response422(res, message, {username: [message]})
            } else {
                if (!user.compareHash(validated.password)) {
                    MainHelper.createLoginLog(user.userType, user.id, ipAddress, 0);
                    return MainHelper.response422(res,
                        "Password incorrect!",
                        {
                            password: ["Password incorrect!"]
                        })
                }
                JWT.sign(user.toObject(), process.env.APP_KEY, {expiresIn: "365 days"}, function (err, token) {
                        console.log(process.env.APP_KEY)
                        if (err) {
                            throw err;
                        }
                        ApiToken.create({email: user.email, token: token})
                            .then(apiToken => {
                                MainHelper.createLoginLog(type, user.id, ipAddress, 1);
                                return MainHelper.response200(res,
                                    "Login Successful!",
                                    Object.assign(apiToken.toObject(), user.toObject()));
                            })
                            .catch(err => {
                                throw err;
                            });
                    }
                );
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async findUser(validated) {
        let res = null;

        // Check for admin

        res = await Admin.findOne({email: validated.email});
        if (res) {
            return res
        }

        // Check for Business

        res = await Business.findOne({email: validated.email});
        if (res) {
            return res
        } else {

            //Check for individuals

            res = await Individual.findOne({email: validated.email});
            return res
        }
    }
}

module.exports = LoginController