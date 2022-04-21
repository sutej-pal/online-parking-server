"use strict";

const Validator = require('./validator');

module.exports = class RegisterBusinessValidator extends Validator {
    /**
     * Rules
     */
    rules = {
        businessName: 'required|string',
        firstName: 'required|string',
        lastName: 'required|string',
        email: 'required|email',
        password: 'required|string',
        mobile: 'string',
        established: 'date',
        newsLetter: 'boolean',
        promotions: 'boolean'
    };
}
