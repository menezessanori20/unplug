"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const auth_1 = require("../lib/auth");
function requireAuth(req, res, next) {
    const header = req.header("authorization");
    const token = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : null;
    if (!token) {
        return res.status(401).json({ error: "Missing Authorization Bearer token" });
    }
    try {
        const payload = (0, auth_1.verifyAccessToken)(token);
        req.userId = payload.sub;
        return next();
    }
    catch {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}
