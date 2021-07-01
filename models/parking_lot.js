const mongoose = require('mongoose');

const parkingLotSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        business: {
            required: true,
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Business'
        },
        parkingSpots: [
            {
                vehicle: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Vehicle'
                },
                capacity: Number,
                available: Number
            }
        ],
        established: Date,
        address: {
            lat: Number,
            lng: Number,
            addressLineOne: {
                type: String,
                required: true
            },
            addressLineTwo: {
                type: String,
                required: true
            },
            city: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'City'
            }
        },
        contact: {
            mobile: String
        },
        ratings: Number,
        reviews: [
            {
                review: String,
                name: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Individual'
                },
            }
        ],
        price: [
            {
                vehicle: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Vehicle',
                },
                hourlyPrice: {
                    type: Number
                }
            }
        ],
        isDeleted: {
            type: Boolean,
            default: false
        },
        isActive: {
            type: Boolean,
            default: true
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
    }
);

module.exports = mongoose.model('ParkingLot', parkingLotSchema);
