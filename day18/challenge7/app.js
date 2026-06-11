const fs = require('fs');
fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log('File content:');
    console.log(data);
    setTimeout(() => {
        console.log('\nRead operation completed');
    }, 1500);
});

console.log('Should demonstrate asynchronous behavior.');
