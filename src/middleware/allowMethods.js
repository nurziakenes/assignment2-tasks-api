function allowMethods(...methods) {
    return function (req, res, next) {
        if (methods.includes(req.method)) {
            return next();
        }

        res.set('Allow', methods.join(', '));

        res.status(405).json({
            error: {
                status: 405,
                message: "Method Not Allowed"
            }
        });
    };
}

module.exports = allowMethods;