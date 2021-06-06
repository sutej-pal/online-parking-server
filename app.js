const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const env = require('dotenv');
const fileUpload = require('express-fileupload');
const cors = require('cors');

/**
 * Initialize express
 */
const app = express();

/**
 * Enable logger
 */
app.use(logger('dev'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(fileUpload({}));
app.use(cookieParser());

/**
 * Enable project to read .env
 */
env.config();


/**
 * Set static files path
 */
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Enable CORS
 */
app.use(cors());

/**
 * Add DB
 */
const db = require('./engine/db');

/**
 * Bootstrap routes
 */
app.use(require('./api/routes'));

/**
 * Enable cron
 */
const cron = require('./config/cron');


module.exports = app;