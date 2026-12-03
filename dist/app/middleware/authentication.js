"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authentication = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const genEnv_1 = require("../config/genEnv");
const database_1 = require("../config/database");
const createError_1 = __importDefault(require("../utilities/createError"));
const http_status_codes_1 = require("http-status-codes");
const authentication = (...roles) => {
    return async (req, res, next) => {
        try {
            const token = req.cookies.accessToken ||
                req.headers.authorization?.split(" ")[1];
            if (!token) {
                throw new createError_1.default(http_status_codes_1.StatusCodes.UNAUTHORIZED, "Access token required");
            }
            const verifiedToken = jsonwebtoken_1.default.verify(token, genEnv_1.envVars.ACCESS_TOKEN_SECRET);
            const user = await database_1.pool.query(`SELECT id, email, role FROM users WHERE id = $1`, [verifiedToken.id]);
            if (user.rowCount === 0) {
                throw new createError_1.default(http_status_codes_1.StatusCodes.UNAUTHORIZED, "User not found");
            }
            if (roles.length && !roles.includes(user.rows[0].role)) {
                throw new createError_1.default(http_status_codes_1.StatusCodes.FORBIDDEN, "You don't have permission");
            }
            req.user = {
                id: user.rows[0].id,
                email: user.rows[0].email,
                role: user.rows[0].role
            };
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.authentication = authentication;
