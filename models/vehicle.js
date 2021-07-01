const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const VehicleSchema = new Schema(
    {
        name: String,
        dimensions: {
            length: Number,
            breadth: Number,
            height: Number
        },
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
                delete ret._id;
                delete ret.__v;
                return ret;
            }
        }
    });

module.exports = mongoose.model("Vehicle", VehicleSchema);
