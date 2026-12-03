"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const http_status_codes_1 = require("http-status-codes");
const database_1 = require("../../config/database");
const createError_1 = __importDefault(require("../../utilities/createError"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const token_1 = __importDefault(require("../../utilities/token"));
const login = async (payload) => {
    const isUserExist = await database_1.pool.query(`
    SELECT * FROM users WHERE email = $1
    `, [payload.email]);
    if (isUserExist.rowCount === 0) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.UNAUTHORIZED, 'Invalid email or password');
    }
    const user = isUserExist.rows[0];
    const verifyPassword = await bcrypt_1.default.compare(payload.password, user.password);
    if (!verifyPassword) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.UNAUTHORIZED, 'Password does not match');
    }
    const jwt_payload = {
        id: user.id,
        email: user.email,
        role: user.role
    };
    const { password, ...rest } = user;
    return { accessToken: (0, token_1.default)(jwt_payload, 'access'), refreshToken: (0, token_1.default)(jwt_payload, 'refresh'), rest };
};
exports.authService = {
    login
};
