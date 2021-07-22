const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const BillingTypesSchema = new Schema(
    {
        name: String,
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
    });

module.exports = mongoose.model("BillingType", BillingTypesSchema);
