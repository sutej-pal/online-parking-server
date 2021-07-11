const mongoose = require('mongoose');

// const priceSchema = new mongoose.Schema(
//     {
//         vehicle: {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: 'Vehicle',
//         },
//         hourlyPrice: {
//             type: Number
//         }
//     },
//     {
//         timestamps: true,
//         toObject: {
//             transform: (obj, ret) => {
//                 ret.id = ret._id;
//                 delete ret._id;
//                 delete ret.__v;
//                 return ret;
//             }
//         }
//     }
// );

const reviewSchema = new mongoose.Schema(
    {
        review: String,
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Individual'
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

const parkingSpotSchema = new mongoose.Schema(
    {
        vehicle: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Vehicle'
        },
        capacity: Number,
        available: Number,
        hourlyPrice: {
            type: Number
        }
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
        parkingSpots: [parkingSpotSchema],
        established: Date,
        geometry: {
            location: {
                lat: Number,
                lng: Number,
            }
        },
        address: {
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
        reviews: [ reviewSchema ],
        // price: [ priceSchema ],
        isDeleted: {
            type: Boolean,
            default: false
        },
        isActive: {
            type: Boolean,
            default: false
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
