"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.meRouter = void 0;
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const requireAuth_1 = require("../middleware/requireAuth");
exports.meRouter = (0, express_1.Router)();
exports.meRouter.get("/", requireAuth_1.requireAuth, async (req, res) => {
    const userId = req.userId;
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, name: true, createdAt: true },
    });
    if (!user)
        return res.status(404).json({ error: "User not found" });
    return res.json({ user });
});
