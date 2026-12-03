"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const http_status_codes_1 = require("http-status-codes");
const database_1 = require("../../config/database");
const createError_1 = __importDefault(require("../../utilities/createError"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const createUser = async (payload) => {
    const { name, email, password, role } = payload;
    console.log(email);
    const isUserExist = await database_1.pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
    console.log(isUserExist);
    if (isUserExist.rowCount !== 0) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "User already exists with this email");
    }
    const passHash = await bcrypt_1.default.hash(password, 10);
    const user = await database_1.pool.query(`INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, COALESCE($4, 'ATTENDEE'))
     RETURNING name, email, role, created_at, updated_at`, [name, email, passHash, role]);
    return user.rows[0];
};
const getAllUsers = async () => {
    const result = await database_1.pool.query(`
    SELECT * FROM users
    `);
    return {
        total: result.rowCount,
        data: result.rows
    };
};
exports.UserService = {
    createUser, getAllUsers
};
