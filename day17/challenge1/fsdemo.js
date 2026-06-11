const fs = require('fs').promises;
const userInput = "Node.js is awesome!";
async function challenge1() {
    await fs.writeFile('feedback.txt', userInput);
    console.log('data written successfully.');
        console.log('Reading the file');
    const data = await fs.readFile('feedback.txt', 'utf8');
    console.log(data);
}
challenge1();