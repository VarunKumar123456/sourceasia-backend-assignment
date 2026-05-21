const { rateData } = require('../models/store');

const LIMIT = 5;
const WINDOW = 60 * 1000;

function handleRequest(user_id) {
    const now = Date.now();

    if (!rateData.has(user_id)) {
        rateData.set(user_id, {
            timestamps: [],
            rejected: 0
        });
    }

    const user = rateData.get(user_id);

    user.timestamps = user.timestamps.filter(
        ts => now - ts < WINDOW
    );

    if (user.timestamps.length >= LIMIT) {
        user.rejected += 1;
        return { allowed: false };
    }

    user.timestamps.push(now);
    return { allowed: true };
}

function getStats() {
    let result = {};

    for (let [user, data] of rateData.entries()) {
        result[user] = {
            accepted: data.timestamps.length,
            rejected: data.rejected
        };
    }

    return result;
}

module.exports = { handleRequest, getStats };