const mongoose = require('mongoose');
const db = require('./db');
const Trip = require('./travlr');
const fs = require('fs');

const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
    console.log('Database seeded successfully');
};

mongoose.connection.on('connected', async () => {
    await seedDB();
    mongoose.connection.close();
});