function isValidURL(url) {
    return typeof url === "string" &&
        (url.startsWith("http://") || url.startsWith("https://")) &&
        url.length <= 2048;
}

module.exports = { isValidURL };