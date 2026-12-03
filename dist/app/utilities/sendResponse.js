"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendResponse = void 0;
const sendResponse = (res, payload) => {
    const { statusCode, success, message, data, meta } = payload;
    return res.status(statusCode).json({
        success,
        message: message ?? null,
        ...(meta && { meta }),
        data: data ?? null,
    });
};
exports.sendResponse = sendResponse;
