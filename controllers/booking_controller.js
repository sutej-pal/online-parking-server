const MainHelper = require('../helpers/main_helper');
const Booking = require('../models/booking');
const ParkingLot = require('../models/parking_lot');
const Utils = require('../utilities/utilities')
const mongoose = require("mongoose");

class BookingController {

    static async index(req, res) {
    }

    static async create(req, res) {
        try {
            let obj = {
                parkingLot: req.body.parkingLot,
                parkingSpot: '',
                arrivalDateTime: req.body.arrivalDateTime,
                exitDateTime: req.body.exitDateTime,
                vehicle: req.body.vehicle
            }

            // check for parking spot availability

            let isParkingAvailable = false;

            let temp = await ParkingLot.findById(obj.parkingLot);
            let parkingLot = Object.assign({}, temp.toObject())
            let index;

            if (parkingLot && parkingLot.parkingSpots && parkingLot.parkingSpots.length > 0) {
                let parkingSpots = parkingLot.parkingSpots;
                let parkingLotsCount = parkingLot.parkingSpots.length;
                for (let i = 0; i < parkingLotsCount; i++) {
                    if (parkingSpots[i].vehicle.toString() === obj.vehicle) {

                        if (parkingSpots[i].bookings.length > 0) {
                            let timeRanges = parkingSpots[i].bookings.map(booking => {
                                return [booking.arrivalDateTime, booking.exitDateTime]
                            });

                            // must return true if time range overlaps
                            if (Utils.checkOverlap(timeRanges, [req.body.arrivalDateTime, req.body.exitDateTime])) {
                                break;
                            } else {
                                isParkingAvailable = true
                                obj.parkingSpot = parkingSpots[i].id;
                                index = i;
                                break;
                            }
                        } else {
                            isParkingAvailable = true
                            obj.parkingSpot = parkingSpots[i].id;
                            index = i;
                            break;
                        }
                    }
                }
            }

            if (isParkingAvailable) {
                let booking = await Booking.create(obj);
                temp.parkingSpots[index].bookings.push({
                    arrivalDateTime: req.body.arrivalDateTime,
                    exitDateTime: req.body.exitDateTime,
                    booking: booking
                });
                temp.save().then(savedDoc => {
                    console.log(savedDoc);
                    return MainHelper.response200(
                        res,
                        "Booking Successful",
                        booking.toObject()
                    );
                })
            } else {
                return MainHelper.response400(
                    res,
                    "Booking Not available",
                );
            }

        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async update(req, res) {
    }

    static async delete(req, res) {
    }
}

module.exports = BookingController;
