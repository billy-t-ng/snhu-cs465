var express = require('express');
var router = express.Router();
var controlTravel = require('../controllers/travel');

/* GET travel page. */
router.get('/', controlTravel.travel);

module.exports = router;