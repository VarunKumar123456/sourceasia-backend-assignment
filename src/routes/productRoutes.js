const express = require('express');
const router = express.Router();

const {
    createProduct,
    getProducts,
    getProduct,
    addMedia
} = require('../controllers/productController');

router.post('/products', createProduct);
router.get('/products', getProducts);
router.get('/products/:id', getProduct);
router.post('/products/:id/media', addMedia);

module.exports = router;