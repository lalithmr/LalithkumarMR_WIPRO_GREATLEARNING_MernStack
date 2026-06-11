const moment = require("moment");
const name = process.argv[2];
const currentDateTime = moment().format("ddd MMM D YYYY, hh:mm A");
console.log(`"Hello, ${name}! Today is ${currentDateTime}"`);