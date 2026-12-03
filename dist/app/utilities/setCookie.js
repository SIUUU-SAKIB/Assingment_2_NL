"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const genEnv_1 = require("../config/genEnv");
const setAuthCookie = (res, accessToken, refreshToken) => {
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: genEnv_1.envVars.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 15 * 60 * 1000
    });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: genEnv_1.envVars.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
};
exports.default = setAuthCookie;
