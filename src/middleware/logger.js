function logger(req, res, next) {
    const start = Date.now();

    res.on('finish', () => {
        const date = new Date().toISOString();
        const duration = Date.now() - start;

        console.log(
            `[${date}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
        );
    });

    next();
}

module.exports = logger;