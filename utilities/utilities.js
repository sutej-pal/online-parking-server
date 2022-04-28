const moment = require('moment');
const fs = require('fs');
const {v4: uuidv4} = require('uuid');
const storage = require('../config/storage');
const {Country, State, City} = require("country-state-city");

let imageExtensions = ['png', 'jpeg', 'jpg'];

module.exports = class Utils {

    toTitleCase(str) {
        return str.replace(
            /\w\S*/g,
            (txt) => {
                return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
            }
        );
    }

    checkOverlap(timeSegments, bookingTime) {
        let ret = false;
        for (let i = 0; i < timeSegments.length; i++) {
            ret = moment(bookingTime[0]).isSame(timeSegments[i][0]);
            if (ret) {
                break;
            }
            ret = moment(bookingTime[0]).isBetween(timeSegments[i][0], timeSegments[i][1]);
            if (ret) {
                break;
            }
        }
        return ret;
    }

    static getFileObject(file, path) {
        let arr = file.name.split('.');
        let fileExtension = arr[arr.length - 1];
        if (!imageExtensions.includes(fileExtension)) {
            throw 'invalid file'
        }
        let fileName = uuidv4() + '.' + fileExtension;
        let filePath = storage.base + path + fileName;
        return {
            file: file.data,
            fileExtension,
            fileName,
            filePath
        }
    }

    static async writeFile(path, file) {
        try {
            fs.writeFileSync(path, file);
            return 'ok'
        } catch (e) {
            throw e
        }
    }

    static readFileAsString(path) {
        return new Promise((resolve, reject) => {
            try {
                const filename = require.resolve(path);
                fs.readFile(filename, 'utf8', (err, string) => {
                    if (err) {
                        reject(err);
                    }
                    resolve(string)
                });
            } catch (e) {
                reject(e);
            }
        })
    }

    static getAllCountries() {
        return Country.getAllCountries();
    }
    static getStatesOfCountry(isoCode) {
        return State.getStatesOfCountry(isoCode);
    }
    static getCitiesOfState(countryIsoCode, stateIsoCode) {
        return City.getCitiesOfState(countryIsoCode, stateIsoCode);
    }

    static saveCountries() {
        const list = Country.getAllCountries();
        list.forEach(country => {
            let states = State.getStatesOfCountry(country.isoCode);
            states.forEach(state => {
                let cities = City.getCitiesOfState(country.isoCode, state.isoCode)
                cities.forEach((city) => console.log(city));
            })
        })
    }
};
