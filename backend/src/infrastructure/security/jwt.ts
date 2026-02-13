import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

export type JwtPayload = {
  sub: string;
  email: string;
};

export const signToken = (payload: JwtPayload): string =>
  jwt.sign(payload, env.jwt.secret, { expiresIn: env.jwt.expiresIn } as any);

export const verifyToken = (token: string): JwtPayload =>
  jwt.verify(token, env.jwt.secret) as JwtPayload;
