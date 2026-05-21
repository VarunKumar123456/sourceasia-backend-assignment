const express = require('express');
const router = express.Router();

const { postRequest, getStats } = require('../controllers/rateController');

router.post('/request', postRequest);
router.get('/stats', getStats);

module.exports = router;