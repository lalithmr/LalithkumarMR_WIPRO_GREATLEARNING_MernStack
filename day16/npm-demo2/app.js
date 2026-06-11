const figlet = require("figlet");
const chalk = require("chalk");
figlet("Welcome to Node.js", (err, data) => {
    console.log(chalk.green(data));
});