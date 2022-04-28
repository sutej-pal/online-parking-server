const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const CitySchema = new Schema(
    {
        name: String,
        stateCode: {
            required: true,
            type: mongoose.Schema.Types.ObjectId,
            ref: 'State'
        },
        CountryCode: {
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
