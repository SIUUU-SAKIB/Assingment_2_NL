"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const catchAsync_1 = require("../../utilities/catchAsync");
const sendResponse_1 = require("../../utilities/sendResponse");
const http_status_codes_1 = require("http-status-codes");
const auth_service_1 = require("./auth.service");
const setCookie_1 = __importDefault(require("../../utilities/setCookie"));
const createError_1 = __importDefault(require("../../utilities/createError"));
const genEnv_1 = require("../../config/genEnv");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = require("../../config/database");
const token_1 = __importDefault(require("../../utilities/token"));
const login = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await auth_service_1.authService.login(req.body);
    (0, setCookie_1.default)(res, result.accessToken, result.refreshToken);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "User logged in successfully",
        data: result
    });
    console.log(req.user);
});
const refreshToken = async (req, res, next) => {
    try {
        const refreshToken = req.cookies?.refreshToken;
        if (!refreshToken) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.UNAUTHORIZED, "Refresh token required");
        }
        const decoded = jsonwebtoken_1.default.verify(refreshToken, genEnv_1.envVars.REFRESH_TOKEN_SECRET);
        const result = await database_1.pool.query(`SELECT id, name, email, role FROM users WHERE id = $1`, [decoded.id]);
        if (result.rowCount === 0) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.UNAUTHORIZED, "User not found");
        }
        const user = result.rows[0];
        const newAccessToken = (0, token_1.default)(user, "access");
        const newRefreshToken = (0, token_1.default)(user, "refresh");
        (0, setCookie_1.default)(res, newAccessToken, newRefreshToken);
        res.status(http_status_codes_1.StatusCodes.OK).json({
            success: true,
            message: "Token refreshed successfully",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.authController = {
    login,
    refreshToken
};
