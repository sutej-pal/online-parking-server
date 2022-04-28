const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const StateSchema = new Schema(
    {
        name: String,
        code: String,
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

module.exports = mongoose.model("State", StateSchema);
