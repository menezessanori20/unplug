import express from "express";
import cors from "cors";

import { env } from "./lib/env";
import { authRouter } from "./routes/auth";
import { meRouter } from "./routes/me";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRouter);
app.use("/me", meRouter);

app.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend running on http://localhost:${env.PORT}`);
});

