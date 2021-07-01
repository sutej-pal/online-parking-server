'use strict';

const Admin = require('../../models/admin');

const JWT = require('jsonwebtoken');

const MainHelper = require('../../helpers/main_helper');

const response401 = {
    message: 'Unauthenticated',
};

const findUser = async (data) => {
    let res = null;

    switch (data.userType) {
        case 'individual' : {
            res = await Admin.findOne({
                email: data.email,
                isDeleted: false,
                isActive: true,
            });
            if (res) {
                return res
            } else {
                break;
            }
        }
        case 'business' : {
            res = await Admin.findOne({
                email: data.email,
                isDeleted: false,
                isActive: true,
            });
            if (res) {
                return res
            } else {
                break;
            }
        }
        case 'admin' : {
            res = await Admin.findOne({
                email: data.email,
                isDeleted: false,
                isActive: true,
            });
            if (res) {
                return res
            } else {
                break;
            }
        }
    }
}

function AuthMiddleware(req, res, next) {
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
                findUser(data).then(user => {
                    console.log('user', user);
                })
                    // .then((admin) => {
                    //
                    //     // check if admin is still active
                    //     if (!admin) {
                    //         return res.status(401).json(response401);
                    //     }
                    //     // delete all tokens if admin inactive
                    //     if (admin.isDeleted || !admin.isActive) {
                    //         MainHelper.deleteUserToken(admin);
                    //         return res.status(401).json(response401);
                    //     } else {
                    //         // if all is well forward the request
                    //         req.user = admin;
                    //         next();
                    //     }
                    // })
                    // .catch((err) => {
                    //     console.log(err);
                    // });
            });
        } else {
            return res.status(401).json(response401);
        }
    } else {
        return res.status(401).json(response401);
    }
}

module.exports = AuthMiddleware;
