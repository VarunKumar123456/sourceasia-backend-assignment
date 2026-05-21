const { products, media } = require('../models/store');
const { v4: uuidv4 } = require('uuid');

function createProduct(data) {
    // Duplicate SKU check
    for (let p of products.values()) {
        if (p.sku === data.sku) {
            return null;
        }
    }

    const id = uuidv4();

    products.set(id, {
        id,
        name: data.name,
        sku: data.sku
    });

    media.set(id, {
        images: data.image_urls || [],
        videos: data.video_urls || []
    });

    return { id, name: data.name, sku: data.sku };
}

function getProducts(limit, offset) {
    const all = Array.from(products.values());

    return all.slice(offset, offset + limit).map(p => {
        const m = media.get(p.id);

        return {
            id: p.id,
            name: p.name,
            sku: p.sku,
            image_count: m.images.length,
            video_count: m.videos.length
        };
    });
}

function getProductById(id) {
    if (!products.has(id)) return null;

    const p = products.get(id);
    const m = media.get(id);

    return {
        ...p,
        image_urls: m.images,
        video_urls: m.videos
    };
}

function addMedia(id, newMedia) {
    if (!media.has(id)) return null;

    const m = media.get(id);

    if (newMedia.image_urls) {
        m.images.push(...newMedia.image_urls);
    }

    if (newMedia.video_urls) {
        m.videos.push(...newMedia.video_urls);
    }

    return true;
}

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    addMedia
};