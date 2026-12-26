function notFound(req, res) {
    res.status(404).json({
        error: {
            status: 404,
            message: "Not Found"
        }
    });
}

module.exports = notFound;