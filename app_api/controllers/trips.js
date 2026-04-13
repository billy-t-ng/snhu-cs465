const mongoose = require('mongoose');
require('../models/travlr');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
    const q = await Trip.find({}).exec();
    if (!q) {
        return res.status(404).json({ message: 'No trips found' });
    }
    return res.status(200).json(q);
};

const tripsFindByCode = async (req, res) => {
    const q = await Trip.findOne({ code: req.params.tripCode }).exec();
    if (!q) {
        return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(q);
};

const tripsAddTrip = async (req, res) => {
    try {
        console.log('Request body:', req.body);
        console.log('Content-Type:', req.headers['content-type']);

        const newTrip = new Trip({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });
        const savedTrip = await newTrip.save();
        res.status(201).json(savedTrip);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const tripsUpdateTrip = async (req, res) => {
    const q = await Trip.findOneAndUpdate(
        { code: req.params.tripCode },
        {
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        },
        { new: true }
    );
    if (!q) {
        return res.status(400).json({ message: 'Trip not found' });
    }
    return res.status(200).json(q);
};

module.exports = { tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip };
