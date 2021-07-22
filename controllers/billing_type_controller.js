const MainHelper = require('../helpers/main_helper');
const BillingType = require('../models/billing_type');

class SampleController {

    static async index(req, res) {
        try {
            let billingTypes = await BillingType.find({isDeleted: false});
            let result = billingTypes.map(billingType => {
                return billingType.toObject()
            })
            return MainHelper.response200(
                res,
                "Vehicle List",
                result
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async create(req, res) {
        try {
            let billingType = await BillingType.create(req.body);
            return MainHelper.response200(
                res,
                "Billing type created Successfully",
                billingType.toObject()
            );
        } catch (e) {
            console.log(e);
            return MainHelper.response500(res);
        }
    }

    static async update(req, res) {
    }

    static async delete(req, res) {
    }
}

module.exports = SampleController;
