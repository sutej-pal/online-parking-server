'use strict';

const Individual = require('../../models/individual');

const JWT = require('jsonwebtoken');

const MainHelper = require('../../helpers/main_helper');

const response401 = {
    message: 'Unauthenticated',
};


function IndividualAuthMiddleware(req, res, next) {
    // check if auth Authorization header exists
    if (req.header('Authorization')) {
        const authHeader = req.header('Authorization');
        const pieces = authHeader.split(' ');
        if (pieces.length === 2) {
            const token = pieces[1];

            //validate token

            JWT.verify(token, process.env.APP_KEY, function (err, data) {
                if (err) {
                    return res.status(401).json(response401);
                }
                Individual.findOne({
                    email: data.email,
                    isDeleted: false,
                    isActive: true,
                }).then((individual) => {

                    // check if individual is still active
                    if (!individual) {
                        return res.status(401).json(response401);
                    }
                    // delete all tokens if individual inactive
                    if (individual.isDeleted || !individual.isActive) {
                        MainHelper.deleteUserToken(individual);
                        return res.status(401).json(response401);
                    } else {
                        // if all is well forward the request
                        req.individual = business;
                        next();
                    }
                })
                    .catch((err) => {
                        console.log(err);
                    });
            });
        } else {
            return res.status(401).json(response401);
        }
    } else {
        return res.status(401).json(response401);
    }
}

module.exports = IndividualAuthMiddleware;
