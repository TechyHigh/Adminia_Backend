export const requestContext = (req, res, next) => {

    // Client IP
    const forwardedFor = req.headers["x-forwarded-for"];

    const ipAddress =
        forwardedFor?.split(",")[0]?.trim() ||
        req.socket?.remoteAddress ||
        req.ip ||
        null;

    req.requestContext = {
        ipAddress,
        userAgent: req.get("user-agent") || null,
        method: req.method,
        path: req.originalUrl,
    };

    next();
};