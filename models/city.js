const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const CitySchema = new Schema(
    {
        name: String,
        state: {
            required: true,
            type: mongoose.Schema.Types.ObjectId,
            ref: 'State'
        },
        country: {
            required: true,
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Country'
        }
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

module.exports = mongoose.model("City", CitySchema);
