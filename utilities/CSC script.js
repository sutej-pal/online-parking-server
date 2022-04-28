let Country = require('country-state-city').Country;
let State = require('country-state-city').State;
let City = require('country-state-city').City;

function saveCountries() {
    const list = Country.getAllCountries();
    list.forEach(country => {
        let states = State.getStatesOfCountry(country.isoCode);
        states.forEach(state => {
            let cities = City.getCitiesOfState(country.isoCode, state.isoCode)
            cities.forEach((city) => console.log(city));
        })
    })
}

saveCountries();
