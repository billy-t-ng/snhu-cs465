const express = require('express');
const router = express.Router();
const { expressjwt } = require('express-jwt');

const auth = expressjwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256'],
  requestProperty: 'payload'
});

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Auth routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Trip routes
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);
router.post('/trips', auth, tripsController.tripsAddTrip);
router.put('/trips/:tripCode', auth, tripsController.tripsUpdateTrip);

module.exports = router;