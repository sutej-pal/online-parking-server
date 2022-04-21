const MainHelper = require('../helpers/main_helper');
const Vehicle = require('../models/vehicle');

class VehicleController {

    static async index(req, res) {
        try {
            let vehicles = await Vehicle.find({isDeleted: false});
            let result = vehicles.map(vehicle => {
                return vehicle.toObject()
            })
            return MainHelper.response200(
                res,
                "Vehicle List",
                result
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async create(req, res) {
        try {
            let vehicle = await Vehicle.create(req.body);
            return MainHelper.response200(
                res,
                "Vehicle created Successfully",
                vehicle.toObject()
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async update(req, res) {
        try {
            let vehicleId = req.params.id
            let vehicle = await Vehicle.findByIdAndUpdate(vehicleId, {...req.body}, {new: true});
            return MainHelper.response200(
                res,
                "Vehicle Updated Successfully",
                vehicle.toObject()
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async delete(req, res) {
        try {
            let vehicleId = req.params.id
            await Vehicle.findByIdAndUpdate(vehicleId, {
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

module.exports = VehicleController;
