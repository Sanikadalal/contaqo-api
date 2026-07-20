const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateTokenHandler = asyncHandler(async (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (authHeader && authHeader.startsWith("Bearer")) {
        const token = authHeader.split(" ")[1];
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded.user;
            next();
        } catch {
            res.status(401);
            throw new Error("Token is not valid");
        }
    } else {
        res.status(401);
        throw new Error("Authorization header is missing or invalid");
    }
});

module.exports = validateTokenHandler;
