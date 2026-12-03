"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.envVars = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const createError_1 = __importDefault(require("../utilities/createError"));
const http_status_codes_1 = require("http-status-codes");
dotenv_1.default.config();
const getEnv = (key, defaultValue) => {
    const value = process.env[key] ?? defaultValue;
    if (value === undefined) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "No enviroment variable found");
    }
    else {
        return value;
    }
};
exports.envVars = {
    PORT: getEnv("PORT"),
    DATABASE_URL: getEnv('DATABASE_URL'),
    ACCESS_TOKEN_SECRET: getEnv(`ACCESS_TOKEN_SECRET`),
    ACCESS_EXPIRES: getEnv(`ACCESS_EXPIRES`),
    REFRESH_EXPIRES: getEnv(`REFRESH_EXPIRES`),
    REFRESH_TOKEN_SECRET: getEnv(`REFRESH_TOKEN_SECRET`),
    NODE_ENV: getEnv(`NODE_ENV`)
};
