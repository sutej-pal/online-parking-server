const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        firstName: {
            type: String,
            required: true
        },
        email: String,
        password: String,
        established: Date,
        image: String,
        gallery: [
            {
                type: String
            }
        ],
        isDeleted: {
            type: Boolean,
            default: false
        },
        isActive: {
            type: Boolean,
            default: true
        },
        userType: {
            type: String,
            required: true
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
