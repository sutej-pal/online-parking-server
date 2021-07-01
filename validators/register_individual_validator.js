"use strict";

const Validator = require('./validator');

module.exports = class RegisterIndividualValidator extends Validator {
    /**
     * Rules
     */
    rules = {
        email: 'required|email',
        password: 'required|string',
        userType: 'required|string',
    };
}
