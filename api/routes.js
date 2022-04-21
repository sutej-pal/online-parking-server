const express = require('express');
const Router = express.Router();

/**
 * Business routes
 */

Router.use('/api/business/', require('./routes/business_apis'));

/**
 * Individual APIs
 */
Router.use('/api/', require('./routes/individual_apis'));

/**
 * Admin APIs
 */
Router.use('/api/admin', require('./routes/admin_apis'));

Router.use('*', (req, res) => {
    res.status(404).json({
        message: "You might be lost"
    });
})


/**
 * Export all application routes
 */

module.exports = Router;
