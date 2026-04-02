const mongoose = require('mongoose');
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

module.exports = { tripsList, tripsFindByCode };