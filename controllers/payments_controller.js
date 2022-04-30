const MainHelper = require('../helpers/main_helper');
const Razorpay = require('razorpay');
const crypto = require('crypto');

class PaymentsController {

    static async index(req, res) {
    }

    static async create(req, res) {
        const instance = new Razorpay({
            key_id: process.env.razorpay_key_id,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });

        const options = req.body

        const customer = await createCustomer(instance, options);

        instance.orders.create({
            amount: options.amount,
            currency: options.currency,
            receipt: options.receipt,
            notes: options.notes,
        }, (err, order) => {
            if (err) {
                return MainHelper.response500(res);
            }
            if (order) {
                order['customer_id'] = customer.id;
                return MainHelper.response200(res, "Order created Successfully", order);
            }
        })
    }

    static async verifyPayment(req, res) {
        const string = req.body.razorpay_order_id + "|" + req.body.razorpay_payment_id;
        const generated_signature = crypto.createHmac('SHA256', process.env.RAZORPAY_KEY_SECRET)
            .update(string)
            .digest('hex')
        if (generated_signature === req.body.razorpay_signature) {
            return MainHelper.response200(res, "Payment verification successful");
        } else {
            return MainHelper.response400(res, "Payment verification failed");
        }
    }

    static async delete(req, res) {
    }
}

function createCustomer(instance, options) {
    return new Promise((resolve, reject) => {
        instance.customers.create({
            name: options.name,
            contact: options.contact,
            email: options.email,
            fail_existing: 0
        }, (err, customer) => {
            if (err) {
                reject('Failed to create customer');
            }
            if (customer) {
                resolve(customer);
            }
        })
    })
}

module.exports = PaymentsController;
