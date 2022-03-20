const MainHelper = require('../helpers/main_helper');
const ParkingLot = require('../models/parking_lot');
const mongoose = require("mongoose");
const fs = require("fs");
const Utils = require("../utilities/utilities");
const storage = require("../config/storage");

class ParkingLotController {

    static async index(req, res) {
        try {
            let businessId = req.business.id
            let parkingLots = await ParkingLot.find({business: businessId, isDeleted: false})
            let result = parkingLots.map(parkingLot => {
                return parkingLot.toObject()
            })
            return MainHelper.response200(
                res,
                "Parking lots List",
                result
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async getById(req, res) {
        try {
            let parkingLotId = req.params.id
            let parkingLot = await ParkingLot.findOne({_id: parkingLotId, isDeleted: false})
                .populate({path: 'business', select: 'name'})
                .populate({path: 'parkingSpots', populate: {path: 'vehicle'}})
                .populate({path: 'price', populate: {path: 'vehicle'}})
                .populate({path: 'reviews', populate: {path: 'user'}});
            return MainHelper.response200(
                res,
                "Parking lot",
                parkingLot.toObject()
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async register(req, res) {
        try {
            let object = {...req.body, ...{business: req.business.id}}
            let parkingLot = await ParkingLot.create(object)
            return MainHelper.response200(
                res,
                "Parking lot registration successful!",
                parkingLot.toObject()
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async update(req, res) {
        try {
            let parkingLotId = req.params.id
            parkingLotId = mongoose.Types.ObjectId(parkingLotId);
            let object = {...req.body};
            delete object.business;
            if (req.files && req.files.gallery) {
                object.gallery = await saveParkingLotImages(req.files.gallery)
            }
            let parkingLot = await ParkingLot.findByIdAndUpdate(parkingLotId, object, {new: true})
            return MainHelper.response200(
                res,
                "Parking lot Updated successfully!",
                parkingLot.toObject()
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async delete(req, res) {
        try {
            let parkingLotId = req.params.id
            await ParkingLot.findByIdAndUpdate(parkingLotId, {
                isActive: false,
                isDeleted: true
            }, {new: true})
            return MainHelper.response200(res, "Parking lot deleted successfully!");
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

}

async function saveParkingLotImages(gallery) {
    let images = [];
    if (Array.isArray(gallery)) {
        images = gallery.map(file => {
            return writeFile(file);
        });
    return Promise.all(images);
    } else {
        images.push(await writeFile(gallery));
        return images
    }
}

function writeFile(file) {
    return new Promise((resolve, reject) => {
        let fileObject = Utils.getFileObject(file, storage.parkingLotGallery);
        fs.writeFile(fileObject.filePath, fileObject.file, function (err) {
            if (err) {
                return console.log(err);
            } else {
                resolve(storage.parkingLotGallery + fileObject.fileName);
            }
        });
    })
}

module.exports = ParkingLotController
