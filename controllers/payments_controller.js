const MainHelper = require('../helpers/main_helper');
const Razorpay = require('razorpay');
const sha256 = require('js-sha256');

class PaymentsController {

    static async index(req, res) {
    }

    static async create(req, res) {
        const instance = new Razorpay({key_id: 'rzp_test_tMwnmNia92ZzZq', key_secret: 'Yw8D7WxqWgjCPyF08rL8qDeQ'});

        const options = req.body

        instance.orders.create({
            amount: options.amount,
            currency: options.currency,
            receipt: options.receipt,
            notes: options.notes,
            "bank_account": {
                "account_number": "765432123456789",
                "name": "Gaurav Kumar",
                "ifsc": "HDFC0000053"
            }
        }, (err, order) => {
            if (err) {
                return MainHelper.response500(res);
            }
            if (order) {
                return MainHelper.response200(res, "Order created Successfully", order);
            }
        })
    }

    static async verifyPayment(req, res) {
        const generated_signature = sha256(req.body.razorpay_order_id + "|" + req.body.razorpay_payment_id, 'Yw8D7WxqWgjCPyF08rL8qDeQ');

        if (generated_signature === req.body.razorpay_signature) {
            console.log('payment is successful')
        }
    }

    static async delete(req, res) {
    }
}

module.exports = PaymentsController;
