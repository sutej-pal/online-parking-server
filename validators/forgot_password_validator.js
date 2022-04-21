"use strict";

const Validator = require('./validator');

module.exports = class ForgotPasswordValidator extends Validator {
    /**
     * Rules
     */
    rules = {
        email: 'required|email',
    };
}
