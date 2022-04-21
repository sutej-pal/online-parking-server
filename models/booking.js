const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const BookingSchema = new Schema(
    {
        parkingLot: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ParkingLot',
            required: true,
        },
        individual: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Individual',
            required: true,
        },
        vehicle: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Vehicle',
        },
        arrivalDateTime: {
            type: Date,
            required: true
        },
        exitDateTime: {
            type: Date,
            required: true
        },
    },
    {
        timestamps: true,
        toObject: {
            transform: (obj, ret) => {
                ret.id = ret._id;
                delete ret._id;
                delete ret.__v;
                return ret;
            }
        }
    });

module.exports = mongoose.model("Booking", BookingSchema);
