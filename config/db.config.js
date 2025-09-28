const mongoose = require('mongoose');

const MongoMemoryServer = require('mongodb-memory-server').MongoMemoryServer;

MongoMemoryServer.create()
    .then((mongoServer) => mongoose.connect(mongoServer.getUri(), {
        dbName: "tweets"
    }))
    .then(() => console.log('Connected to in-memory MongoDB'))
    .catch((err) => {
        console.error('Failed to connect to in-memory MongoDB', err)
        process.exit(1);
    });

process.on('SIGINT', async () => {
    mongoose.disconnect()
        .then(() => {
            console.log('Disconnected from in-memory MongoDB');
            process.exit(0);
        })
        .catch((err) => {
            console.error('Error during disconnection', err);
            process.exit(1);
        });
});