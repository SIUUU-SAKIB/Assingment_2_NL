import jwt, { SignOptions } from "jsonwebtoken";
import { envVars } from "../config/genEnv";
import { StringValue } from "ms";

const generateToken = (
  payload: {
    id: string;
    email: string;
    role: string;
  },
  type: "access" | "refresh"
) => {
  const secret =
    type === "access"
      ? envVars.ACCESS_TOKEN_SECRET
      : envVars.REFRESH_TOKEN_SECRET;

  const expiresIn: StringValue =
    type === "access"
      ? (envVars.ACCESS_EXPIRES as StringValue)
      : (envVars.REFRESH_EXPIRES as StringValue);

  const options: SignOptions = { expiresIn };

  return jwt.sign(payload, secret, options);
};

export default generateToken;