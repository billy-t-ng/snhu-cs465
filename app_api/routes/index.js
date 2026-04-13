const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// GET all trips
router.get('/trips', tripsController.tripsList);

// GET single trip by code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// POST - add a trip
router.route('/trips').post(tripsController.tripsAddTrip);

// PUT - update a trip
router.route('/trips/:tripCode').put(tripsController.tripsUpdateTrip);

module.exports = router;
