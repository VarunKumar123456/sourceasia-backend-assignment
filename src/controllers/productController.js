const {
    createProduct,
    getProducts,
    getProductById,
    addMedia
} = require('../services/productService');

const { isValidURL } = require('../utils/validator');

// ✅ CREATE PRODUCT
exports.createProduct = (req, res) => {
    const { name, sku, image_urls, video_urls } = req.body;

    // 🔴 Basic validation
    if (!name || name.trim() === "" || !sku || sku.trim() === "") {
        return res.status(400).json({ error: "Invalid input" });
    }

    // 🔴 Image URL validation
    if (image_urls) {
        if (!Array.isArray(image_urls)) {
            return res.status(400).json({ error: "image_urls must be an array" });
        }

        if (image_urls.length > 20) {
            return res.status(400).json({ error: "Max 20 images allowed" });
        }

        for (let url of image_urls) {
            if (!isValidURL(url)) {
                return res.status(400).json({ error: "Invalid image URL" });
            }
        }
    }

    // 🔴 Video URL validation
    if (video_urls) {
        if (!Array.isArray(video_urls)) {
            return res.status(400).json({ error: "video_urls must be an array" });
        }

        if (video_urls.length > 20) {
            return res.status(400).json({ error: "Max 20 videos allowed" });
        }

        for (let url of video_urls) {
            if (!isValidURL(url)) {
                return res.status(400).json({ error: "Invalid video URL" });
            }
        }
    }

    // 🔴 Create product
    const product = createProduct(req.body);

    if (!product) {
        return res.status(409).json({ error: "Duplicate SKU" });
    }

    return res.status(201).json(product);
};


// ✅ GET PRODUCTS (LIST API)
exports.getProducts = (req, res) => {
    let limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    // 🔥 IMPORTANT: limit cap (performance)
    if (limit > 50) limit = 50;

    const result = getProducts(limit, offset);
    res.json(result);
};


// ✅ GET PRODUCT BY ID
exports.getProduct = (req, res) => {
    const product = getProductById(req.params.id);

    if (!product) {
        return res.status(404).json({ error: "Not found" });
    }

    res.json(product);
};


// ✅ ADD MEDIA
exports.addMedia = (req, res) => {
    const { image_urls, video_urls } = req.body;

    // 🔴 Must have at least one
    if (!image_urls && !video_urls) {
        return res.status(400).json({ error: "No media provided" });
    }

    // 🔴 Validate image_urls
    if (image_urls) {
        if (!Array.isArray(image_urls)) {
            return res.status(400).json({ error: "image_urls must be an array" });
        }

        if (image_urls.length > 20) {
            return res.status(400).json({ error: "Max 20 images allowed" });
        }

        for (let url of image_urls) {
            if (!isValidURL(url)) {
                return res.status(400).json({ error: "Invalid image URL" });
            }
        }
    }

    // 🔴 Validate video_urls
    if (video_urls) {
        if (!Array.isArray(video_urls)) {
            return res.status(400).json({ error: "video_urls must be an array" });
        }

        if (video_urls.length > 20) {
            return res.status(400).json({ error: "Max 20 videos allowed" });
        }

        for (let url of video_urls) {
            if (!isValidURL(url)) {
                return res.status(400).json({ error: "Invalid video URL" });
            }
        }
    }

    // 🔴 Add media
    const success = addMedia(req.params.id, req.body);

    if (!success) {
        return res.status(404).json({ error: "Not found" });
    }

    res.json({ message: "Media added" });
};