import jwt from "jsonwebtoken";

import { env } from "./env";

export type AuthTokenPayload = {
  sub: string;
};

export function signAccessToken(userId: string) {
  const payload: AuthTokenPayload = { sub: userId };
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "7d" });
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_SECRET) as AuthTokenPayload;
}

