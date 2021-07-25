const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const BookingSchema = new Schema(
    {
        parkingLot: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ParkingLot',
            required: true,
        },
        parkingSpot: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
        },
        vehicle: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Vehicle',
            required: true,
        },
        entranceDateTime: {
            type: Date,
            required: true
        },
        leaveDateTime: {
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
