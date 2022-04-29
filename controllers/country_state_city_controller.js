const MainHelper = require('../helpers/main_helper');
const City = require('../models/city');
const State = require('../models/state');
const Country = require('../models/country');
const Utils = require("../utilities/utilities");

class CountryStateCityController {

    static async index(req, res) {
    }

    static async create(req, res) {

        // const countries = Utils.getAllCountries();
        // countries.forEach(country => {
        const country = await Country.create({
            name: 'India',
            code: 'IN',
        });

        let states = Utils.getStatesOfCountry(country.code);
        states.map(async (state) => {
            const state1 = await State.create({
                name: state.name,
                code: state.isoCode,
                country: country._id
            });
            let cities = Utils.getCitiesOfState('IN', state.isoCode)
            cities.map(async (city) => {
                try {
                    await City.create({
                        name: city.name,
                        country: country._id,
                        state: state1._id
                    })
                } catch (e) {
                    console.log(e);
                }
            });
        });
        return MainHelper.response200(res, "Updated Successfully!");
    }

    static async update(req, res) {
    }

    static async delete(req, res) {
    }
}

module.exports = CountryStateCityController;
