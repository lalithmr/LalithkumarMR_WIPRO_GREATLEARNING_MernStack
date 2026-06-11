const EventEmitter = require('events');
class NotificationSystem extends EventEmitter { }
const msg = new NotificationSystem();
msg.on('userLoggedIn', (username) => {
    console.log(`User ${username} logged in.`);
});
msg.on('userLoggedOut', (username) => {
    console.log(`User ${username} logged out.`);
});
msg.on('sessionExpired', (username) => {
    console.log(`Session expired for user ${username}.`);
});
const currentUser = 'kh';
msg.emit('userLoggedIn', currentUser);
msg.emit('userLoggedOut', currentUser);
setTimeout(() => {
    msg.emit('sessionExpired', currentUser);
}, 5000);