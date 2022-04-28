const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
    {
        review: String,
        ratings: Number,
        images: [
            {
                type: String
            }
        ],
        author: {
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
            ref: 'Vehicle',
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        count: Number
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
        type: {
            type: String,
            required: true
        },
        parkingSpots: [parkingSpotSchema],
        minBookingDuration: {
            type: Number,
            required: true
        },
        established: Date,
        geometry: {
            lat: Number,
            lng: Number,
        },
        gallery: [
            {
                type: String
            }
        ],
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
        ratings: Number, // This will be updated according to total review ratings
        reviews: [reviewSchema],
        amenities: {
          cctv: Boolean,
          secured: Boolean,
          twentyFourHourService: Boolean,
          wheelChairEntrance: Boolean
        },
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
