const Utils = require('../utilities/utilities');

function test() {
    let timeStamps = [
        [
            "2021-07-21T18:00:00+05:30",
            "2021-07-21T19:00:00+05:30"
        ],
        [
            "2021-07-21T14:00:00+05:30",
            "2021-07-21T15:00:00+05:30"
        ]
    ]

    let res = Utils.checkOverlap(timeStamps, [
        "2021-07-21T14:00:00+05:30",
        "2021-07-21T15:00:00+05:30"
    ]);
    console.log('res', res);
}

test();