const transporter = require("../config/mail");
const Individual = require('../models/individual');
const MainHelper = require("../helpers/main_helper");
const ForgotPasswordValidator = require("../validators/forgot_password_validator");
const Utils = require("../utilities/utilities");
const Handlebars = require("handlebars");

class ForgotPasswordController {

    static async forgotPassword(req, res) {
        try {
            const validator = new ForgotPasswordValidator(req);
            if (validator.fails()) {
                return MainHelper.response422(
                    res,
                    "Some validation error occurred!",
                    validator.errors().all()
                );
            }
            const individual = await Individual.findOne(
                {
                    email: validator.validated.email,
                    isDeleted: false,
                    isActive: true,
                }
            )
            if (individual) {
                const data = {
                    individualName: individual.firstName + ' ' + Individual.lastName,
                    passwordResetLink: 'sample-link'
                };
                const resp = await ForgotPasswordController.sendPasswordResetInstructions(individual.email, data);
                if (resp) {
                    return MainHelper.response200(res, "Instructions sent. Please check your mailbox");
                }
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async sendPasswordResetInstructions(to = "bar@example.com, baz@example.com", data) {

        const HtmlString = await Utils.readFileAsString('../templates/password_reset_instructions.html');

        const template = Handlebars.compile(HtmlString);
        const result = template(data);

        let info = await transporter.sendMail({
            from: '"Pal\'s Parking" <foo@example.com>',
            to: to,
            subject: "Complete your password reset request",
            html: result
        });
        console.log('mail info', info)
        return info
    }
}

module.exports = ForgotPasswordController
