"use strict";

const Validator = require('./validator');

module.exports = class RegisterBusinessValidator extends Validator {
    /**
     * Rules
     */
    rules = {
        name: 'required|string',
        firstName: 'required|string',
        email: 'required|email',
        password: 'required|string',
        userType: 'required|string',
    };
}
