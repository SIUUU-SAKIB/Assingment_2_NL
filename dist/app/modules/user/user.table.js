"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userDB = void 0;
const database_1 = require("../../config/database");
const userDB = async () => {
    await database_1.pool.query(`
    create table IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    isActive BOOLEAN DEFAULT true,
    role VARCHAR(255) DEFAULT 'ATTENDEE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
    `);
};
exports.userDB = userDB;
