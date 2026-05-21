const express = require('express');

const rateRoutes = require('./src/routes/rateRoutes');
const productRoutes = require('./src/routes/productRoutes');

const app = express();

// 🔥 Middleware
app.use(express.json());

// 🔥 Root route (impress HR)
app.get('/', (req, res) => {
    res.send("🚀 Source Asia Backend Assignment API Running");
});

// 🔥 Routes
app.use('/', rateRoutes);
app.use('/', productRoutes);

// 🔥 PORT FIX (VERY IMPORTANT FOR DEPLOYMENT)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});