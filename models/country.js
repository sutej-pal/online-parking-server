const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const CountrySchema = new Schema(
    {
        name: String,
        code: String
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

module.exports = mongoose.model("Country", CountrySchema);
