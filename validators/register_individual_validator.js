"use strict";

const Validator = require('./validator');

module.exports = class RegisterIndividualValidator extends Validator {
    /**
     * Rules
     */
    rules = {
        email: 'required|email',
        firstName: 'required|string',
        lastName: 'required|string',
        phone: 'required|string',
        password: 'required|string',
        city: 'required|string'
    };
}
