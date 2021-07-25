const ParkingLot = require('../models/parking_lot');

const MainHelper = require('../helpers/main_helper');

class ParkingLotSearchController {

    static async search(req, res) {
        try {
            let response = await ParkingLot.find({isActive: true, isDeleted: false});
            let parkingLots = response.map(parkingLot => {
                return parkingLot.toObject()
            });
            let result = [];
            if (parkingLots.length > 0) {
                result = await searchParkingLotsByDistance(parkingLots, req.body.location);
                result = await searchParkingLotsByVehicleType(result, req.body.vehicle, req.body.entranceDateTime, req.body.leaveDateTime);

                return MainHelper.response200(
                    res,
                    "Parking lots List",
                    result
                );
            } else {
                return MainHelper.response200(
                    res,
                    "No Parking Lot found in this area",
                    result
                );
            }
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async create(req, res) {
    }

    static async update(req, res) {
    }

    static async delete(req, res) {
    }
}

function calculateDistanceBetweenLatLong(lat1, lng1, lat2, lng2) {
    const p = 0.017453292519943295; // Math.PI / 180
    const c = Math.cos;
    const a = 0.5 - c((lat2 - lat1) * p) / 2 + c(lat1 * p) * c(lat2 * p) * (1 - c((lng2 - lng1) * p)) / 2;
    return 12742 * Math.asin(Math.sqrt(a)) // 2 * R; R = 6371 km
}

async function searchParkingLotsByDistance(parkingLots, location) {
    let result = [];
    await parkingLots.map(async parkingLot => {
        // distance in KM
        let distance = calculateDistanceBetweenLatLong(location.lat, location.lng, parkingLot.geometry.location.lat, parkingLot.geometry.location.lng)
        if (distance < 5) {
            result.push(parkingLot);
        }
    });
    return result
}

async function searchParkingLotsByVehicleType(parkingLots, vehicle) {

    let result = [];
    await parkingLots.map(async parkingLot => {
        parkingLot.parkingSpots.forEach((parkingSpot) => {
            bookingType.
            parkingSpot.bookings.hasOwnProperty()
        })
        // distance in KM
        let distance = calculateDistanceBetweenLatLong(location.lat, location.lng, parkingLot.geometry.location.lat, parkingLot.geometry.location.lng)
        if (distance < 5) {
            result.push(parkingLot);
        }
    });
    return result
}

module.exports = ParkingLotSearchController;
