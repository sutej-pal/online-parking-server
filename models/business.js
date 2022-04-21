const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema(
    {
        firstName: String,
        lastName: String,
        mobile: String,
        email: String,
        password: String,
        businessName: String,
        established: Date,
        newsLetter: {
            type: Boolean,
            default: false
        },
        promotions: {
            type: Boolean,
            default: false
        },
        isDeleted: {
            type: Boolean,
            default: false
        },
        isActive: {
            type: Boolean,
            default: false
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

businessSchema.pre("save", function (next) {
    this.password = bcrypt.hashSync(this.password, bcrypt.genSaltSync(10));
    next();
});

businessSchema.methods.compareHash = function (password) {
    return bcrypt.compareSync(password, this.password);
};

module.exports = mongoose.model('Business', businessSchema);
