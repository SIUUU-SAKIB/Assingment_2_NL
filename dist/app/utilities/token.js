"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const genEnv_1 = require("../config/genEnv");
const generateToken = (payload, type) => {
    const secret = type === "access"
        ? genEnv_1.envVars.ACCESS_TOKEN_SECRET
        : genEnv_1.envVars.REFRESH_TOKEN_SECRET;
    const expiresIn = type === "access"
        ? genEnv_1.envVars.ACCESS_EXPIRES
        : genEnv_1.envVars.REFRESH_EXPIRES;
    const options = { expiresIn };
    return jsonwebtoken_1.default.sign(payload, secret, options);
};
exports.default = generateToken;
