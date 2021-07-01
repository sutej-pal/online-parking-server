const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/onlineParking', {
	useNewUrlParser: true,
	useUnifiedTopology: true
}).then(() => {
	console.info('Connected to Database');
}).catch(() => {
	console.error('Could not establish connection with Database');
});

mongoose.set('useFindAndModify', false);

module.exports = mongoose;
