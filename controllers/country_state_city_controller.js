const MainHelper = require('../helpers/main_helper');
const {Country, State, City} = require("country-state-city");

class CountryStateCityController {

    static async index(req, res) {}

    static async create(req, res) {
        const list = Country.getAllCountries();
        list.forEach(country => {
            let states = State.getStatesOfCountry(country.isoCode);
            states.forEach(state => {
                let cities = City.getCitiesOfState(country.isoCode, state.isoCode)
                cities.forEach((city) => console.log(city));
            })
        })
    }

    static async update(req, res) {}

    static async delete(req, res) {}
}

module.exports = SampleController;
