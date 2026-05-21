const express = require('express');
const app = express();

app.use(express.json());

const rateRoutes = require('./src/routes/rateRoutes');
const productRoutes = require('./src/routes/productRoutes');

app.use('/', rateRoutes);
app.use('/', productRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});