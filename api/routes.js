const express = require('express');
const Router = express.Router();

/**
 * Application routes
 */

Router.use('/', require('./routes/test'));

/**
 * Individual APIs
 */
Router.use('/api', require('./routes/apis'));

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
