const moment = require('moment');


function toTitleCase(str) {
    return str.replace(
        /\w\S*/g,
        (txt) => {
            return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }
    );
}

function checkOverlap(timeSegments, bookingTime) {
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

module.exports = {toTitleCase, checkOverlap};