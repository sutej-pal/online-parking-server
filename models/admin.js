const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
    {
        name: String,
        email: String,
        password: String,
        dob: Date,
        image: String,
        isDeleted: {
            type: Boolean,
            default: false
        },
        userType: {
            type: String,
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        toObject: {
            transform: (obj, ret) => {
                ret.id = ret._id;
                delete ret._id;
                delete ret.password;
                delete ret.__v;
                return ret;
            }
        }
    }
);

adminSchema.pre("save", function (next) {
    this.password = bcrypt.hashSync(this.password, bcrypt.genSaltSync(10));
    next();
});

adminSchema.methods.compareHash = function (password) {
    return bcrypt.compareSync(password, this.password);
};

module.exports = mongoose.model('Admin', adminSchema);
