"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const env_1 = require("./lib/env");
const auth_1 = require("./routes/auth");
const me_1 = require("./routes/me");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/auth", auth_1.authRouter);
app.use("/me", me_1.meRouter);
app.listen(env_1.env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend running on http://localhost:${env_1.env.PORT}`);
});
