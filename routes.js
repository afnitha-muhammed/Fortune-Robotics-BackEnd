const express = require('express');

const PropertyController = require('./controller/propertycontroller')

const router = new express.Router();

router.get('/property-details',propertyController.AllPropertyController)

module.exports = router;