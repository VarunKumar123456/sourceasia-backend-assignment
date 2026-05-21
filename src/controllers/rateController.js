const { handleRequest, getStats } = require('../services/rateService');

const postRequest = (req, res) => {
    const { user_id, payload } = req.body;

    if (!user_id || user_id.trim() === '') {
        return res.status(400).json({ error: 'Invalid user_id' });
    }

    if (payload === undefined) {
        return res.status(400).json({ error: 'Payload required' });
    }

    const result = handleRequest(user_id);

    if (!result.allowed) {
        return res.status(429).json({ error: 'Rate limit exceeded' });
    }

    res.status(201).json({ message: 'Request accepted' });
};

const getStatsController = (req, res) => {
    res.json(getStats());
};

module.exports = {
    postRequest,
    getStats: getStatsController
};