"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
const pg_1 = require("pg");
const genEnv_1 = require("./genEnv");
const createError_1 = __importDefault(require("../utilities/createError"));
const http_status_codes_1 = require("http-status-codes");
const connectionString = genEnv_1.envVars.DATABASE_URL;
if (!connectionString) {
    throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "DTABASE_URL is not set yet");
}
exports.pool = new pg_1.Pool({ connectionString });
